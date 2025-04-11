import Setting from '#models/setting';
import type { HttpContext } from '@adonisjs/core/http';
import { createSettingValidator, updateSettingValidator } from '#validators/setting';

export default class SettingsController {
  async index({ auth, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }
      const settings = await Setting.all();
      return response.json({
        status: 'success',
        data: settings,
        message: 'Settings retrieved successfully',
      });
    } catch (error) {
      console.error('Error fetching settings:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to fetch settings', error: error.message });
    }
  }

  async show({ auth, params, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }
      const setting = await Setting.findBy('name', params.name);
      if (!setting) {
        return response.status(404).json({ status: 'error', message: 'Setting not found' });
      }
      return response.json({
        status: 'success',
        data: setting,
        message: 'Setting retrieved successfully',
      });
    } catch (error) {
      console.error('Error fetching setting:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to fetch setting', error: error.message });
    }
  }

  async store({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }
      const payload = await request.validateUsing(createSettingValidator);
      const setting = await Setting.create({
        name: payload.name ?? null,
        status: payload.status ?? null,
      });
      return response.status(201).json({
        status: 'success',
        data: setting,
        message: 'Setting created successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({ status: 'error', message: 'Validation failed', errors: error.messages });
      }
      console.error('Error creating setting:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to create setting',
        error: error.message,
      });
    }
  }

  async update({ auth, request, params, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }
      const payload = await request.validateUsing(updateSettingValidator);
      const updateData = {
        name: params.name,
        ...(payload.status !== undefined && { status: payload.status }),
      };
      const setting = await Setting.updateOrCreate(
        { name: params.name },
        updateData
      );
      return response.json({
        status: 'success',
        data: setting,
        message: 'Setting updated successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({ status: 'error', message: 'Validation failed', errors: error.messages });
      }
      console.error('Error updating setting:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update setting',
        error: error.message,
      });
    }
  }

  async destroy({ auth, params, response }: HttpContext) {
    try {
      const user = await auth.user;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }
      const setting = await Setting.findBy('name', params.name);
      if (!setting) {
        return response.status(404).json({ status: 'error', message: 'Setting not found' });
      }
      await setting.delete();
      return response.json({
        status: 'success',
        message: 'Setting deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting setting:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to delete setting',
        error: error.message,
      });
    }
  }
}