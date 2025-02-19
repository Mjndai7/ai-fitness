import type { HttpContext } from '@adonisjs/core/http';
import User from '#models/user';
import { updateUserValidator } from '#validators/user';
import { DateTime } from 'luxon';

export default class UsersController {
  /**
   * Fetch the authenticated user's own profile
   */
  public async me({ auth, response }: HttpContext) {
    try {
      const user = await auth.user;
      return response.json({
        status: 'success',
        data: user
      });
    } catch (error) {
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch user profile'
      });
    }
  }

  /**
   * Update the authenticated user's own profile
   */
  public async updateMe({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not found'
        });
      }

      // Validate the incoming data
      const userPayload = await updateUserValidator.validate(request.all());

      // Convert string dob to Luxon DateTime if it's provided
      let dob: DateTime | null = null;
      if (userPayload.dob !== undefined && userPayload.dob !== null) {
        dob = DateTime.fromISO(userPayload.dob);
        if (!dob.isValid) {
          return response.status(400).json({
            status: 'error',
            message: 'Invalid date format for dob'
          });
        }
      }

      // Check for uniqueness if email or whatsapp is updated
      if (userPayload.email && userPayload.email !== user.email) {
        const exists = await User.query().where('email', userPayload.email).first();
        if (exists) {
          return response.status(400).json({
            status: 'error',
            message: 'Email already exists'
          });
        }
      }

      if (userPayload.whatsapp && userPayload.whatsapp !== user.whatsapp) {
        const exists = await User.query().where('whatsapp', userPayload.whatsapp).first();
        if (exists) {
          return response.status(400).json({
            status: 'error',
            message: 'WhatsApp number already exists'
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

      return response.json({
        status: 'success',
        data: user,
        message: 'Profile updated successfully'
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages
        });
      }
      return response.status(500).json({
        status: 'error',
        message: 'Server error',
        error: error.message
      });
    }
  }

  /**
   * Delete the authenticated user's own account
   */
  public async destroy({ auth, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not found'
        });
      }

      await user.delete();
      return response.json({
        status: 'success',
        message: 'Account deleted successfully'
      });
    } catch (error) {
      return response.status(500).json({
        status: 'error',
        message: 'Failed to delete account',
        error: error.message
      });
    }
  }
}