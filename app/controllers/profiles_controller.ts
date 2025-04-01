import Profile from '#models/profile';
import User from '#models/user';
import { createProfileValidator, updateProfileValidator } from '#validators/profile';
import type { HttpContext } from '@adonisjs/core/http';

export default class ProfilesController {
  // Displays the authenticated user's profile
  async index({ auth, inertia }: HttpContext) {
    const user = await auth.user;
    if (!user) return inertia.redirect('/login');
    const profile = await user.related('profile').query().first();
    return inertia.render('profiles/index', { profile: profile || null });
  }

  // Creates a new profile for the authenticated user
  async store({ auth, request, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      
      // Check if the user already has a profile
      const existingProfile = await user.related('profile').query().first();
      if (existingProfile) {
        session.flash('error', 'You already have a profile');
        return response.redirect().back();
      }

      const payload = await request.validateUsing(createProfileValidator);
      payload.userId = user.id; // Explicitly tie the profile to the authenticated user
      await user.related('profile').create(payload);

      session.flash('success', 'Profile created successfully');
      return response.redirect('/settings'); // Redirect to the main settings page
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        session.flash('errors', error.messages);
        return response.redirect().back();
      }
      console.error('Error creating profile:', error);
      session.flash('error', 'Failed to create profile');
      return response.redirect().back();
    }
  }

  // Shows the authenticated user's profile details
  async show({ auth, inertia }: HttpContext) {
    const user = await auth.user;
    if (!user) return inertia.redirect('/login');
    const profile = await user.related('profile').query().first();
    if (!profile) return inertia.redirect('/settings');
    return inertia.render('profiles/show', { profile });
  }

  // Updates the authenticated user's profile
  async update({ auth, request, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      
      const profile = await user.related('profile').query().first();
      if (!profile) {
        session.flash('error', 'Profile not found');
        return response.redirect().back();
      }

      const payload = await request.validateUsing(updateProfileValidator);
      await profile.merge(payload).save();

      session.flash('success', 'Profile updated successfully');
      return response.redirect('/settings');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        session.flash('errors', error.messages);
        return response.redirect().back();
      }
      console.error('Error updating profile:', error);
      session.flash('error', 'Failed to update profile');
      return response.redirect().back();
    }
  }

  // Deletes the authenticated user's profile
  async destroy({ auth, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      
      const profile = await user.related('profile').query().first();
      if (!profile) {
        session.flash('error', 'Profile not found');
        return response.redirect().back();
      }

      await profile.delete();
      session.flash('success', 'Profile deleted successfully');
      return response.redirect('/settings');
    } catch (error) {
      console.error('Error deleting profile:', error);
      session.flash('error', 'Failed to delete profile');
      return response.redirect().back();
    }
  }
}