import User from '#models/user';
import { HttpContext } from '@adonisjs/core/http';
import { randomInt } from 'node:crypto';
import ElloeService from '#services/elloe';
import { registerUserValidator } from '#validators/user';
import nodemailer, { SentMessageInfo } from 'nodemailer';
import env from '#start/env';
import { DateTime } from 'luxon';

export default class AuthController {

  /** 
   * @csrfToken 
   * 
   * @summary Get CSRF Token 
   * @description provides a CSRF token to the client 
   * 
   * @responseBody 200 - {"csrfToken": "token"} 
   */
  async csrfToken({ request, response }: HttpContext) {
    const csrfToken = request.csrfToken;
    return response.json({ csrfToken });
  }

  /** 
   * @register 
   * 
   * @summary Register 
   * @description Registers a new user with the provided credentials 
   * 
   * @requestBody {"firstName": "", "lastName": "", "email": "", "phone": "", "whatsapp": "", "gender": "", "dob": "", "userNs": "", "primaryGoal": "", "currentWeight": "", "targetWeight": "", "height": "", "activityLevel": "", "nutritionChallenge": "", "dietaryPreference": "", "foodAllergiesIntolerances": "", "myBuddyRefer": ""}
   * @responseBody 200 - {"message": "User registered successfully"} 
   */
  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerUserValidator);

    const user = await User.create({
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      phone: payload.phone,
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

  /** 
   * @otp 
   * 
   * @summary Send OTP 
   * @description Sends an OTP to the user's email address and WhatsApp number 
   * 
   * @requestBody {"email": ""} 
   * @responseBody 200 - {"message": "OTP sent to your email and WhatsApp number"} 
   */
  async otp({ request, response }: HttpContext) {
    const { email } = request.only(['email']);
    const user = await User.findByOrFail('email', email);
    
    if (!user.email || user.whatsapp) {
      return response.status(400).json({ message: 'User email or Whatsapp number not found' }); 
    }

    const otp = randomInt(100000, 999999).toString();

    await user.merge({ otp }).save();

    // Send the OTP to the user's WhatsApp number as a priority
  
    await ElloeService.sendOTP(user.whatsapp, otp, user.firstName, user.email);


    // Send the OTP to the user's email address
    await this.sendOTPEmail(user.email, otp);

    return response.json({ message: 'OTP sent to your email and WhatsApp number' });
  }

  /** 
   * Sends OTP via email using Nodemailer. 
   * 
   * @param email - The user's email address 
   * @param otp - The OTP to be sent 
   */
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

  /** 
   * @store 
   * 
   * @summary Login 
   * @description Logins the user with the provided credentials 
   * 
   * @requestBody {"email": "", "otp": ""} 
   * @responseBody 200 - {"message": "You are logged in"} 
   */
  async store({ request, auth, response }: HttpContext) {
    if (auth.isAuthenticated) {
      return response.json({ message: 'You are already logged in' });
    }

    const { email, otp } = request.only(['email', 'otp']);

    // Verify credentials
    const user = await User.verifyCredentials(email, otp);

    // Login user and create a token
    const token = await User.accessTokens.create(user);

    return response.json({ token, user });
  }
}
