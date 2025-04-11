import type { HttpContext } from '@adonisjs/core/http';
import Profile from '#models/profile';
import User from '#models/user';
import { createProfileValidator, updateProfileValidator } from '#validators/profile';

export default class ProfilesController {
  async index({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      const profile = await user.related('profile').query().first();
      return inertia.render('profiles/index', { profile: profile || null });
    } catch (error) {
      console.error('Error fetching profile:', error);
      return inertia.render('profiles/index', {
        errors: { message: 'Failed to fetch profile', detail: error.message },
      });
    }
  }

  async create({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      const existingProfile = await user.related('profile').query().first();
      if (existingProfile) {
        return inertia.render('profiles/index', {
          errors: { message: 'You already have a profile' },
        });
      }
      return inertia.render('profiles/create');
    } catch (error) {
      console.error('Error rendering create form:', error);
      return inertia.render('profiles/create', {
        errors: { message: 'Failed to load create form', detail: error.message },
      });
    }
  }

  async store({ auth, request, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.redirect().toRoute('auth.login');
      }
      const existingProfile = await user.related('profile').query().first();
      if (existingProfile) {
        session.flash('error', 'You already have a profile');
        return response.redirect().back();
      }
      const payload = await request.validateUsing(createProfileValidator);
      payload.userId = user.id;
      await user.related('profile').create(payload);
      session.flash('success', 'Profile created successfully');
      return response.redirect().toRoute('settings.index');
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

  async show({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      const profile = await user.related('profile').query().first();
      if (!profile) {
        return inertia.redirect().toRoute('settings.index');
      }
      return inertia.render('profiles/show', { profile });
    } catch (error) {
      console.error('Error fetching profile:', error);
      return inertia.render('profiles/show', {
        errors: { message: 'Failed to fetch profile', detail: error.message },
      });
    }
  }

  async edit({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      const profile = await user.related('profile').query().first();
      if (!profile) {
        return inertia.render('profiles/index', {
          errors: { message: 'Profile not found' },
        });
      }
      return inertia.render('profiles/edit', { profile });
    } catch (error) {
      console.error('Error fetching profile for edit:', error);
      return inertia.render('profiles/edit', {
        errors: { message: 'Failed to fetch profile', detail: error.message },
      });
    }
  }

  async update({ auth, request, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.redirect().toRoute('auth.login');
      }
      const profile = await user.related('profile').query().first();
      if (!profile) {
        session.flash('error', 'Profile not found');
        return response.redirect().back();
      }
      const payload = await request.validateUsing(updateProfileValidator);
      await profile.merge(payload).save();
      session.flash('success', 'Profile updated successfully');
      return response.redirect().toRoute('settings.index');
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

  async destroy({ auth, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.redirect().toRoute('auth.login');
      }
      const profile = await user.related('profile').query().first();
      if (!profile) {
        session.flash('error', 'Profile not found');
        return response.redirect().back();
      }
      await profile.delete();
      session.flash('success', 'Profile deleted successfully');
      return response.redirect().toRoute('settings.index');
    } catch (error) {
      console.error('Error deleting profile:', error);
      session.flash('error', 'Failed to delete profile');
      return response.redirect().back();
    }
  }
}