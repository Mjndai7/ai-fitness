import type { HttpContext } from '@adonisjs/core/http';
import User from '#models/user';
import { updateUserValidator } from '#validators/user';
import { DateTime } from 'luxon';

export default class UsersController {
  /**
   * Fetch the authenticated user's own profile
   */
  public async me({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      return inertia.render('users/me', { user });
    } catch (error) {
      return inertia.render('errors/serverError', {
        message: 'Failed to fetch user profile',
      });
    }
  }

  /**
   * Update the authenticated user's own profile
   */
  public async updateMe({ auth, request, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('errors/notFound', {
          message: 'User not found',
        });
      }

      // Validate the incoming data
      const userPayload = await updateUserValidator.validate(request.all());

      // Convert string dob to Luxon DateTime if it's provided
      let dob: DateTime | null = null;
      if (userPayload.dob !== undefined && userPayload.dob !== null) {
        dob = DateTime.fromISO(userPayload.dob);
        if (!dob.isValid) {
          return inertia.render('errors/invalidData', {
            message: 'Invalid date format for dob',
          });
        }
      }

      // Check for uniqueness if email or whatsapp is updated
      if (userPayload.email && userPayload.email !== user.email) {
        const exists = await User.query().where('email', userPayload.email).first();
        if (exists) {
          return inertia.render('errors/invalidData', {
            message: 'Email already exists',
          });
        }
      }

      if (userPayload.whatsapp && userPayload.whatsapp !== user.whatsapp) {
        const exists = await User.query().where('whatsapp', userPayload.whatsapp).first();
        if (exists) {
          return inertia.render('errors/invalidData', {
            message: 'WhatsApp number already exists',
          });
        }
      }

      // Prepare the user object for update
      const updatedUser = {
        ...userPayload,
        dob: dob, // Use converted DateTime or null if not provided or invalid
      };

      // Merge the data, now with the correct types
      user.merge(updatedUser);
      await user.save();

      return inertia.render('users/me', {
        user: user,
        message: 'Profile updated successfully'
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('errors/invalidData', {
          errors: error.messages,
        });
      }
      return inertia.render('errors/serverError', {
        message: 'Server error',
      });
    }
  }

  /**
   * Delete the authenticated user's own account
   */
  public async destroy({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('errors/notFound', {
          message: 'User not found',
        });
      }

      await user.delete();
      return inertia.render('users/deleted', {
        message: 'Account deleted successfully',
      });
    } catch (error) {
      return inertia.render('errors/serverError', {
        message: 'Failed to delete account',
      });
    }
  }
}