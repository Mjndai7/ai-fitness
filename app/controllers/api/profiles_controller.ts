import type { HttpContext } from '@adonisjs/core/http';
import Profile from '#models/profile';
import User from '#models/user';
import { createProfileValidator, updateProfileValidator } from '#validators/profile';

export default class ProfilesController {
  async index({ auth, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }
      const profile = await user.related('profile').query().first();
      return response.json({
        status: 'success',
        data: profile || null,
        message: profile ? 'Profile retrieved successfully' : 'No profile found for user',
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch profile',
        error: error.message,
      });
    }
  }

  async store({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }
      const existingProfile = await user.related('profile').query().first();
      if (existingProfile) {
        return response.status(400).json({
          status: 'error',
          message: 'You already have a profile',
        });
      }
      const payload = await request.validateUsing(createProfileValidator);
      const profile = await user.related('profile').create({
        ...payload,
        userId: user.id,
      });
      return response.status(201).json({
        status: 'success',
        data: profile,
        message: 'Profile created successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error creating profile:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to create profile',
        error: error.message,
      });
    }
  }

  // Show method can be removed or kept for future use if needed
  async show({ auth, response }: HttpContext) {
    return this.index({ auth, response }); // Delegate to index for now
  }

  async update({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }
      const profile = await user.related('profile').query().first();
      if (!profile) {
        return response.status(404).json({
          status: 'error',
          message: 'Profile not found for user',
        });
      }
      const payload = await request.validateUsing(updateProfileValidator);
      await profile.merge(payload).save();
      return response.json({
        status: 'success',
        data: profile,
        message: 'Profile updated successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error updating profile:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update profile',
        error: error.message,
      });
    }
  }

  async destroy({ auth, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }
      const profile = await user.related('profile').query().first();
      if (!profile) {
        return response.status(404).json({
          status: 'error',
          message: 'Profile not found for user',
        });
      }
      await profile.delete();
      return response.json({
        status: 'success',
        message: 'Profile deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting profile:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to delete profile',
        error: error.message,
      });
    }
  }
}