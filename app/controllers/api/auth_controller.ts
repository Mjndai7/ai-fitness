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
    try {
      // Validate and consolidate payloads
      const userPayload = await request.validateUsing(createUserValidator);
      const profilePayload = await request.validateUsing(createProfileValidator);
      const allergyPayload = await request.validateUsing(createAllergyValidator);
      const dietPayload = await request.validateUsing(dietValidator);
      const challengePayload = await request.validateUsing(createChallengeValidator);
      const goalPayload = await request.validateUsing(createGoalValidator);

      console.log('Incoming user payload:', userPayload);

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

// Create user and related entities in a single transaction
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
      await Profile.create({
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

    // Attach a single allergy
    if (allergyPayload.foodAllergiesIntolerances) {
      const allergies = await Allergy.query().where('foodAllergiesIntolerances', allergyPayload.foodAllergiesIntolerances);
      await user.related('allergies').attach(allergies.map((allergy) => allergy.id));
    }

      // Attach a single nutrition challenge
    if (dietPayload.nutritionChallenges) {
      const challenges = await Diet.query().where('nutritionChallenge', dietPayload.nutritionChallenges);
      await user.related('diets').attach(challenges.map((challenge) => challenge.id));
    }

    // Attach a single dietary preference
    if (dietPayload.dietaryPreferences) {
      const preferences = await Diet.query().where('dietaryPreference', dietPayload.dietaryPreferences);
      await user.related('diets').attach(preferences.map((preference) => preference.id));
    }
      // Attach challenges
      if (challengePayload.preferredExercise) {
        const exercises = await Challenge.query().where('preferredExercise', challengePayload.preferredExercise);
        await user.related('challenges').attach(exercises.map((exercise) => exercise.id));
      }

      // Attach goals
      if (goalPayload.primaryFocus) {
        const goals = await Goal.query().where('primaryFocus', goalPayload.primaryFocus);
        await user.related('goals').attach(goals.map((goal) => goal.id));
      }

      return response.json({ message: 'User registered successfully', user });
    } catch (error) {
      if (error.messages) {
        // Log detailed validation errors
        console.error('Validation errors:', error.messages);
        return response.status(400).json({ message: 'Validation failure', errors: error.messages });
      }
      // Handle other types of errors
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
