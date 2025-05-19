import User from '#models/user';
import Profile from '#models/profile';
import Allergy from '#models/allergy';
import Diet from '#models/diet';
import Challenge from '#models/challenge';
import Goal from '#models/goal';
import { HttpContext } from '@adonisjs/core/http';
import { randomInt } from 'node:crypto';
import ElloeService from '#services/elloe';
import { createUserValidator } from '#validators/user';
import { createProfileValidator } from '#validators/profile';
import { createAllergyValidator } from '#validators/allergy';
import { dietValidator } from '#validators/diet';
import { createChallengeValidator } from '#validators/challenge';
import { createGoalValidator } from '#validators/goal';
import nodemailer from 'nodemailer';
import sendgrid from '@sendgrid/mail';
import env from '#start/env';
import { DateTime } from 'luxon';
import { parsePhoneNumberWithError } from 'libphonenumber-js';

export default class AuthController {
  async csrfToken({ request, response }: HttpContext) {
    const csrfToken = request.csrfToken;
    return response.json({ csrfToken });
  }

  async register({ request, response }: HttpContext) {
    try {
      // Validate and consolidate payloads
      const userPayload = await request.validateUsing(createUserValidator);
      const profilePayload = await request.validateUsing(createProfileValidator);
      const allergyPayload = await request.validateUsing(createAllergyValidator);
      const dietPayload = await request.validateUsing(dietValidator);
      const challengePayload = await request.validateUsing(createChallengeValidator);
      const goalPayload = await request.validateUsing(createGoalValidator);

      console.log('All incoming payloads:', request.all()); // Log raw request body
      
      // Validate phone numbers with country code
      const isValidPhoneNumber = (value: string): boolean => {
        try {
          const phoneNumber = parsePhoneNumberWithError(value);
          return phoneNumber.isValid();
        } catch {
          return false;
        }
      };

      if (!isValidPhoneNumber(userPayload.whatsapp)) {
        return response.status(400).json({ message: 'Invalid phone number format. Please include a valid country code.' });
      }

      // Convert the dob to a DateTime object if it's a valid date
      let dob: DateTime | null = null;
      if (userPayload.dob) {
        dob = DateTime.fromISO(userPayload.dob);
        if (!dob.isValid) {
          return response.status(400).json({ message: 'Invalid date format for dob' });
        }
      }

      // Create user and related entities
      const user = await User.create({
        firstName: userPayload.firstName,
        lastName: userPayload.lastName,
        email: userPayload.email,
        whatsapp: userPayload.whatsapp,
        gender: userPayload.gender,
        dob: dob,
        myBuddyReferrer: userPayload.myBuddyReferrer,
        termsAccepted: userPayload.termsAccepted || false,
        privacyPolicyAccepted: userPayload.privacyPolicyAccepted || false,
      });

      // Create profile
      const profile = await Profile.create({
        userId: user.id,
        currentWeight: profilePayload.currentWeight,
        targetWeight: profilePayload.targetWeight,
        age: profilePayload.age,
        activityLevel: profilePayload.activityLevel,
        hasEquipment: profilePayload.hasEquipment,
        doesExercise: profilePayload.doesExercise,
        restrictions: profilePayload.restrictions,
        notes: profilePayload.notes,
      });

      // Attach a single allergy (find or create)
      let allergy = null;
      if (allergyPayload.foodAllergiesIntolerances) {
        allergy = await Allergy.findBy('foodAllergiesIntolerances', allergyPayload.foodAllergiesIntolerances);
        if (!allergy) {
          allergy = await Allergy.create({ foodAllergiesIntolerances: allergyPayload.foodAllergiesIntolerances });
        }
        await user.related('allergies').attach([allergy.id]);
      }

      // Attach a single nutrition challenge (find or create)
      let nutritionChallenge = null;
      if (dietPayload.nutritionChallenge) {
        nutritionChallenge = await Diet.findBy('nutritionChallenge', dietPayload.nutritionChallenge);
        if (!nutritionChallenge) {
          nutritionChallenge = await Diet.create({ nutritionChallenge: dietPayload.nutritionChallenge });
        }
        await user.related('diets').attach([nutritionChallenge.id]);
      }

      // Attach a single dietary preference (find or create)
      let dietaryPreference = null;
      if (dietPayload.dietaryPreference) {
        dietaryPreference = await Diet.findBy('dietaryPreference', dietPayload.dietaryPreference);
        if (!dietaryPreference) {
          dietaryPreference = await Diet.create({ dietaryPreference: dietPayload.dietaryPreference });
        }
        await user.related('diets').attach([dietaryPreference.id]);
      }

      // Attach challenges (find or create)
      let challenge = null;
      if (challengePayload.preferredExercise) {
        challenge = await Challenge.findBy('preferredExercise', challengePayload.preferredExercise);
        if (!challenge) {
          challenge = await Challenge.create({ preferredExercise: challengePayload.preferredExercise });
        }
        await user.related('challenges').attach([challenge.id]);
      }

      // Attach goals (find or create)
      let goal = null;
      if (goalPayload.primaryFocus) {
        goal = await Goal.findBy('primaryFocus', goalPayload.primaryFocus);
        if (!goal) {
          goal = await Goal.create({ primaryFocus: goalPayload.primaryFocus });
        }
        await user.related('goals').attach([goal.id]);
      }

      // Return all payloads in the response
      return response.json({
        message: 'User registered successfully',
        data: {
          user: userPayload,
          profile: profilePayload,
          allergy: allergyPayload,
          diet: dietPayload,
          challenge: challengePayload,
          goal: goalPayload,
        },
      });
    } catch (error) {
      if (error.messages) {
        console.error('Validation errors:', error.messages);
        return response.status(400).json({ message: 'Validation failure', errors: error.messages });
      }
      console.error('Unexpected error:', error);
      return response.status(500).json({ message: 'Internal server error' });
    }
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
    const sendGridApiKey = env.get('SENDGRID_API_KEY');
    const sendGridEmailFrom = env.get('SENDGRID_EMAIL_FROM');

    if (sendGridApiKey && sendGridEmailFrom) {
      sendgrid.setApiKey(sendGridApiKey);
      const msg = {
        to: email,
        from: sendGridEmailFrom,
        subject: 'Your OTP Code',
        text: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
      };

      const sendGridWithRetry = async (msg: any, retries = 3, delay = 1000) => {
        for (let i = 0; i < retries; i++) {
          try {
            await sendgrid.send(msg);
            console.log('Email sent via SendGrid:', `OTP sent to ${email}`);
            return;
          } catch (error) {
            if (i === retries - 1) throw error;
            await new Promise(resolve => setTimeout(resolve, delay));
          }
        }
      };

      try {
        await sendGridWithRetry(msg);
        return;
      } catch (error) {
        console.error('Error sending OTP via SendGrid:', error);
      }
    }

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
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
    };

    const sendMailWithRetry = async (transporter: nodemailer.Transporter, mailOptions: nodemailer.SendMailOptions, retries = 3, delay = 1000) => {
      for (let i = 0; i < retries; i++) {
        try {
          const emailInfo = await transporter.sendMail(mailOptions);
          console.log('Email sent via Nodemailer:', emailInfo.response);
          return;
        } catch (error) {
          if (i === retries - 1) throw error;
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    };

    try {
      await sendMailWithRetry(transporter, mailOptions);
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