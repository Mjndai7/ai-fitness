import User from '#models/user';
import Profile from '#models/profile';
import Allergy from '#models/allergy';
import Diet from '#models/diet';
import Challenge from '#models/challenge';
import Goal from '#models/goal';
import { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import { parsePhoneNumberWithError } from 'libphonenumber-js';
import { createUserValidator } from '#validators/user';
import { createProfileValidator } from '#validators/profile';
import { createAllergyValidator } from '#validators/allergy';
import { dietValidator } from '#validators/diet';
import { createChallengeValidator } from '#validators/challenge';
import { createGoalValidator } from '#validators/goal';

export default class RegisterController {
  async index({ auth, request, response, inertia }: HttpContext) {
    if (request.method() === 'POST') {
      try {
        // Validate and consolidate payloads
        const userPayload = await request.validateUsing(createUserValidator);
        const profilePayload = await request.validateUsing(createProfileValidator);
        const allergyPayload = await request.validateUsing(createAllergyValidator);
        const dietPayload = await request.validateUsing(dietValidator);
        const challengePayload = await request.validateUsing(createChallengeValidator);
        const goalPayload = await request.validateUsing(createGoalValidator);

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
          if (userPayload.dob instanceof Date) {
            dob = DateTime.fromJSDate(userPayload.dob);
          } else if (typeof userPayload.dob === 'string') {
            dob = DateTime.fromISO(userPayload.dob);
          }
        }

        // Create user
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

        // Attach allergies
        if (allergyPayload.foodAllergiesIntolerances && allergyPayload.foodAllergiesIntolerances.length > 0) {
          const allergies = await Allergy.query().whereIn('foodAllergiesIntolerances', allergyPayload.foodAllergiesIntolerances);
          await user.related('allergies').attach(allergies.map((allergy) => allergy.id));
        }

        // Attach diets
        if (dietPayload.nutritionChallenges && dietPayload.nutritionChallenges.length > 0) {
          const challenges = await Diet.query().whereIn('name', dietPayload.nutritionChallenges);
          await user.related('diets').attach(challenges.map((challenge) => challenge.id));
        }

        if (dietPayload.dietaryPreferences && dietPayload.dietaryPreferences.length > 0) {
          const preferences = await Diet.query().whereIn('name', dietPayload.dietaryPreferences);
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

        // Log in the user
        await auth.use('web').login(user);

        // Redirect to a protected route
        return response.redirect('/dashboard');
      } catch (error) {
        return response.status(400).json({ message: 'Registration failed', error: error.messages });
      }
    } else {
      return inertia.render('auth/register');
    }
  }
}
