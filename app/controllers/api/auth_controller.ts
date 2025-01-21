import User from '#models/user';
import { HttpContext } from '@adonisjs/core/http';
import { randomInt } from 'node:crypto';
import ElloeService from '#services/elloe';
import { registerUserValidator } from '#validators/user';
import nodemailer, { SentMessageInfo } from 'nodemailer';
import env from '#start/env';
import { DateTime } from 'luxon';
import { parsePhoneNumberWithError } from 'libphonenumber-js';

export default class AuthController {
  async csrfToken({ request, response }: HttpContext) {
    const csrfToken = request.csrfToken;
    return response.json({ csrfToken });
  }

  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerUserValidator);

    // Validate phone numbers with country code
    const isValidPhoneNumber = (value: string): boolean => {
      try {
        const phoneNumber = parsePhoneNumberWithError(value);
        return phoneNumber.isValid();
      } catch {
        return false;
      }
    };

    if (!isValidPhoneNumber(payload.whatsapp)) {
      return response.status(400).json({ message: 'Invalid phone number format. Please include a valid country code.' });
    }

    const user = await User.create({
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      whatsapp: payload.whatsapp,
      gender: payload.gender,
      dob: DateTime.fromISO(payload.dob),
      userNs: payload.userNs,
      primaryGoal: payload.primaryGoal,
      currentWeight: payload.currentWeight,
      targetWeight: payload.targetWeight,
      height: payload.height,
      activityLevel: payload.activityLevel,
      nutritionChallenge: payload.nutritionChallenge,
      dietaryPreference: payload.dietaryPreference,
      foodAllergiesIntolerances: payload.foodAllergiesIntolerances,
      myBuddyRefer: payload.myBuddyRefer,
    });

    return response.json({ message: 'User registered successfully', user });
  }

  async otp({ request, response }: HttpContext) {
    const { email } = request.only(['email']);

    try {
      const user = await User.findByOrFail('email', email);
      const otp = randomInt(100000, 999999).toString();
      await user.merge({ otp }).save();

      await ElloeService.sendOTP(user.whatsapp, otp, user.firstName, user.email);
      console.log(`OTP ${otp} sent to WhatsApp number: ${user.whatsapp}`);

      await this.sendOTPEmail(user.email, otp);

      return response.json({ message: 'OTP sent to your email and WhatsApp number' });
    } catch (error) {
      return response.status(404).json({ message: 'User not found' });
    }
  }

  async sendOTPEmail(email: string, otp: string) {
    const emailHost = env.get('EMAIL_HOST');
    const emailPort = env.get('EMAIL_PORT');
    const emailUser = env.get('EMAIL_USER');
    const emailPass = env.get('EMAIL_PASS');
    const emailUseSSL = env.get('EMAIL_USE_SSL');
    const emailFrom = env.get('EMAIL_FROM');

    if (!emailHost || !emailPort || !emailUser || !emailPass || !emailFrom) {
      throw new Error('Missing email configuration in environment variables');
    }

    const transporter = nodemailer.createTransport({
      host: emailHost,
      port: parseInt(emailPort, 10),
      secure: emailUseSSL === 'true',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
      tls: {
        rejectUnauthorized: false,
        ciphers: 'SSLv3',
      },
    });

    const mailOptions = {
      from: emailFrom,
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
    };

    try {
      const emailInfo: SentMessageInfo = await transporter.sendMail(mailOptions);
      console.log('Email sent:', emailInfo.response);
    } catch (error) {
      console.error('Error sending OTP via email:', error);
      throw new Error('Unable to send OTP via email.');
    }
  }

  async store({ request, auth, response }: HttpContext) {
    if (auth.isAuthenticated) {
      return response.json({ message: 'You are already logged in' });
    }

    const { email, otp } = request.only(['email', 'otp']);

    try {
      const user = await User.verifyCredentials(email, otp);
      const token = await User.accessTokens.create(user);

      return response.json({ token, user });
    } catch (error) {
      return response.status(401).json({ message: 'Invalid credentials' });
    }
  }
}
