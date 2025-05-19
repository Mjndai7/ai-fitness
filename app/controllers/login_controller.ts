import { DateTime } from 'luxon';
import User from '#models/user';
import { HttpContext } from '@adonisjs/core/http';
import { randomInt } from 'crypto';
import ElloeService from '#services/elloe';
import nodemailer from 'nodemailer';
import sendgrid from '@sendgrid/mail';
import env from '#start/env';

class LoginController {
  async index({ request, response, inertia }: HttpContext) {
    if (request.method() === 'POST') {
      const { email } = request.only(['email']);
      
      try {
        const user = await User.findByOrFail('email', email);

        // Generate random 6-digit OTP
        const otp = randomInt(100000, 999999).toString();

        // Save plain OTP and the current time in the User model
        await user.merge({ otp, otp_generated_at: DateTime.local() }).save();

        // Try SendGrid API first
        const sendGridApiKey = env.get('SENDGRID_API_KEY');
        const sendGridEmailFrom = env.get('SENDGRID_EMAIL_FROM');

        if (sendGridApiKey && sendGridEmailFrom) {
          sendgrid.setApiKey(sendGridApiKey);
          const msg = {
            to: user.email,
            from: sendGridEmailFrom,
            subject: 'Your OTP Code',
            text: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
          };

          // Retry logic for SendGrid
          const sendGridWithRetry = async (msg, retries = 3, delay = 1000) => {
            for (let i = 0; i < retries; i++) {
              try {
                await sendgrid.send(msg);
                return;
              } catch (error) {
                if (i === retries - 1) throw error;
                await new Promise(resolve => setTimeout(resolve, delay));
              }
            }
          };

          await sendGridWithRetry(msg);
          console.log('Email sent via SendGrid:', `OTP sent to ${user.email}`);
        } else {
          // Fallback to Nodemailer
          const emailHost = env.get('EMAIL_HOST');
          const emailPort = env.get('EMAIL_PORT');
          const emailUser = env.get('EMAIL_USER');
          const emailPass = env.get('EMAIL_PASS');
          const emailUseTLS = env.get('EMAIL_USE_TLS', 'false') === 'true';
          const emailFrom = env.get('EMAIL_FROM');

          if (!emailHost || !emailPort || !emailUser || !emailPass || !emailFrom) {
            throw new Error('Missing email configuration in environment variables');
          }

          const transporter = nodemailer.createTransport({
            host: emailHost,
            port: parseInt(emailPort, 10),
            secure: false,
            auth: {
              user: emailUser,
              pass: emailPass,
            },
            tls: {
              secureProtocol: emailUseTLS ? 'TLSv1_2_method' : undefined,
            },
            logger: true,
            debug: true,
          });

          const mailOptions = {
            from: emailFrom,
            to: user.email,
            subject: 'Your OTP Code',
            text: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
          };

          // Retry logic for Nodemailer
          const sendMailWithRetry = async (transporter, mailOptions, retries = 3, delay = 1000) => {
            for (let i = 0; i < retries; i++) {
              try {
                await transporter.sendMail(mailOptions);
                return;
              } catch (error) {
                if (i === retries - 1) throw error;
                await new Promise(resolve => setTimeout(resolve, delay));
              }
            }
          };

          await sendMailWithRetry(transporter, mailOptions);
          console.log('Email sent via Nodemailer:', `OTP sent to ${user.email}`);
        }

        // Send OTP via WhatsApp
        await ElloeService.sendOTP(user.whatsapp, otp, user.firstName, user.email);
        console.log('WhatsApp OTP sent:', `OTP sent to ${user.whatsapp}`);

        return response.redirect(`/login/otp?email=${email}`);
      } catch (error) {
        console.error('Error sending OTP:', error);
        return response.badRequest('Unable to send OTP via email. Please check WhatsApp for your OTP or try again.');
      }
    } else {
      return inertia.render('auth/login');
    }
  }

  async store({ request, auth, response }: HttpContext) {
    const { email, otp } = request.only(['email', 'otp']);

    try {
      const user = await User.verifyCredentials(email, otp);

      // Check if OTP is still valid
      const otpGeneratedAt: DateTime | null = user.otpGeneratedAt;
      const otpExpiryTime = 5; // Set expiration time in minutes
      const currentTime = DateTime.local();

      if (otpGeneratedAt === null || currentTime.diff(otpGeneratedAt, 'minutes').minutes > otpExpiryTime) {
        return response.status(400).send('OTP has expired');
      }

      // Login user
      await auth.use('web').login(user);

      // Redirect to a protected route
      return response.redirect('/analytics');
    } catch (error) {
      return response.status(401).send('Invalid credentials');
    }
  }
}

export default LoginController;