import type { HttpContext } from '@adonisjs/core/http';
import Setting from '#models/setting';
import { createSettingValidator, updateSettingValidator } from '#validators/setting';

export default class SettingsController {
  async index({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      const settings = await Setting.all();
      return inertia.render('settings/index', { settings });
    } catch (error) {
      console.error('Error fetching settings:', error);
      return inertia.render('settings/index', {
        errors: { message: 'Failed to fetch settings', detail: error.message },
      });
    }
  }

  async show({ auth, params, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      const setting = await Setting.findBy('name', params.name);
      if (!setting) {
        return inertia.render('settings/show', {
          errors: { message: 'Setting not found' },
        });
      }
      return inertia.render('settings/show', { setting });
    } catch (error) {
      console.error('Error fetching setting:', error);
      return inertia.render('settings/show', {
        errors: { message: 'Failed to fetch setting', detail: error.message },
      });
    }
  }

  async create({ auth, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      return inertia.render('settings/create');
    } catch (error) {
      console.error('Error rendering create form:', error);
      return inertia.render('settings/create', {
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
      const payload = await request.validateUsing(createSettingValidator); // Use create validator
      const setting = await Setting.create({
        name: payload.name ?? null,
        status: payload.status ?? null,
      });
      session.flash('success', 'Setting created successfully');
      return response.redirect().toRoute('settings.index');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.redirect().back().withErrors(error.messages);
      }
      console.error('Error creating setting:', error);
      session.flash('error', 'Failed to create setting');
      return response.redirect().back();
    }
  }

  async edit({ auth, params, inertia }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }
      const setting = await Setting.findBy('name', params.name);
      if (!setting) {
        return inertia.render('settings/edit', {
          errors: { message: 'Setting not found' },
        });
      }
      return inertia.render('settings/edit', { setting });
    } catch (error) {
      console.error('Error fetching setting for edit:', error);
      return inertia.render('settings/edit', {
        errors: { message: 'Failed to fetch setting', detail: error.message },
      });
    }
  }

  async update({ auth, request, params, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.redirect().toRoute('auth.login');
      }
      const payload = await request.validateUsing(updateSettingValidator);
      const updateData = {
        name: params.name, // Keep the existing name
        ...(payload.status !== undefined && { status: payload.status }), // Update status if provided
      };
      const setting = await Setting.updateOrCreate(
        { name: params.name },
        updateData
      );
      session.flash('success', 'Setting updated successfully');
      return response.redirect().toRoute('settings.index');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.redirect().back().withErrors(error.messages);
      }
      console.error('Error updating setting:', error);
      session.flash('error', 'Failed to update setting');
      return response.redirect().back();
    }
  }

  async destroy({ auth, params, response, session }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.redirect().toRoute('auth.login');
      }
      const setting = await Setting.findBy('name', params.name);
      if (!setting) {
        session.flash('error', 'Setting not found');
        return response.redirect().back();
      }
      await setting.delete();
      session.flash('success', 'Setting deleted successfully');
      return response.redirect().toRoute('settings.index');
    } catch (error) {
      console.error('Error deleting setting:', error);
      session.flash('error', 'Failed to delete setting');
      return response.redirect().back();
    }
  }
}