import User from '#models/user';
import Profile from '#models/profile';
import Allergy from '#models/allergy';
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

        // Log all incoming payloads (raw request body)
        console.log('All incoming payloads:', request.all());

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
          return inertia.render('auth/register', {
            errors: { whatsapp: 'Invalid phone number format. Please include a valid country code.' },
          });
        }

        // Convert the dob to a DateTime object if it's a valid date
        let dob: DateTime | null = null;
        if (userPayload.dob) {
          dob = DateTime.fromISO(userPayload.dob);
          if (!dob.isValid) {
            return inertia.render('auth/register', {
              errors: { dob: 'Invalid date format for dob' },
            });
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
        if (dietPayload.nutritionChallenges) {
          nutritionChallenge = await Diet.findBy('nutritionChallenge', dietPayload.nutritionChallenges);
          if (!nutritionChallenge) {
            nutritionChallenge = await Diet.create({ nutritionChallenge: dietPayload.nutritionChallenges });
          }
          await user.related('diets').attach([nutritionChallenge.id]);
        }

        // Attach a single dietary preference (find or create)
        let dietaryPreference = null;
        if (dietPayload.dietaryPreferences) {
          dietaryPreference = await Diet.findBy('dietaryPreference', dietPayload.dietaryPreferences);
          if (!dietaryPreference) {
            dietaryPreference = await Diet.create({ dietaryPreference: dietPayload.dietaryPreferences });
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

        // Log in the user (optional, if you want immediate login)
        await auth.use('web').login(user);

        // Redirect to a protected route (e.g., dashboard)
        return response.redirect('/dashboard');
      } catch (error) {
        if (error.messages) {
          // Log validation errors and re-render the form with errors
          console.error('Validation errors:', error.messages);
          return inertia.render('auth/register', {
            errors: error.messages,
          });
        }
        // Handle other errors
        console.error('Unexpected error:', error);
        return inertia.render('auth/register', {
          errors: { general: 'An unexpected error occurred during registration' },
        });
      }
    } else {
      // GET request: Render the registration form
      return inertia.render('auth/register');
    }
  }
}