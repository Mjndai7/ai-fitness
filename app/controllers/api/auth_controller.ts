import User from '#models/user';
import { HttpContext } from '@adonisjs/core/http';
import { randomInt } from 'node:crypto';
import Elloe from '#services/elloe';
import { registerUserValidator } from '#validators/user';
import nodemailer, { SentMessageInfo } from 'nodemailer';
import env from '#start/env';
import { DateTime } from 'luxon';


export default class AuthController {
  /**
   * @register
   * 
   * @summary Register
   * @description Registers a new user with the provided credentials
   * 
   * @requestBody {"firstName": "", "lastName": "", "email": "", "phone": "", "whatsapp": "", "gender": "", "dob": ""}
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
      dob: DateTime.fromISO(payload.dob), // Convert string to DateTime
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

    // Generate random 6-digit OTP with crypto
    const otp = randomInt(100000, 999999).toString();

    // Save OTP in the user record
    await user.merge({ otp }).save();

    // First, send the OTP to the user's email address
    await this.sendOTPEmail(user.email, otp);

    // Then, send the OTP to the user's WhatsApp number
    await Elloe.sendOTP(user.whatsapp, otp, user.firstName);

    return response.json({ message: 'OTP sent to your email and WhatsApp number' });
  }

  /**
   * Sends OTP via email using Nodemailer.
   * 
   * @param email - The user's email address
   * @param otp - The OTP to be sent
   */
  async sendOTPEmail(email: string, otp: string) {
    // Prepare email configurations from environment variables
    const emailHost = env.get('EMAIL_HOST');
    const emailPort = env.get('EMAIL_PORT');
    const emailUser = env.get('EMAIL_USER');
    const emailPass = env.get('EMAIL_PASS');
    const emailUseSSL = env.get('EMAIL_USE_SSL');
    const emailFrom = env.get('EMAIL_FROM');

    // Ensure all required configurations are available
    if (!emailHost || !emailPort || !emailUser || !emailPass || !emailFrom) {
      throw new Error('Missing email configuration in environment variables');
    }

    // Create the transporter
    const transporter = nodemailer.createTransport({
      host: emailHost,
      port: parseInt(emailPort, 10),
      secure: emailUseSSL === 'true', // true for port 465, false for other ports
      auth: {
        user: emailUser,
        pass: emailPass,
      },
      tls: {
        rejectUnauthorized: false,
        ciphers: 'SSLv3',
      },
    });

    // Define email options
    const mailOptions = {
      from: emailFrom,
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
    };

    try {
      // Send email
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

    /**
     * Step 1: Get credentials from the request body
     */
    const { email, otp } = request.only(['email', 'otp']);

    /**
     * Step 2: Verify credentials
     */
    const user = await User.verifyCredentials(email, otp);

    /**
     * Step 3: Login user
     */
    const token = await User.accessTokens.create(user);

    /**
     * Step 4: Send them to a protected route
     */
    return response.json({ token, user });
  }
}
