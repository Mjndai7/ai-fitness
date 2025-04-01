import Setting from '#models/setting';
import type { HttpContext } from '@adonisjs/core/http';
import { updateSettingValidator } from '#validators/setting';

export default class SettingsController {
  // Fetches all global settings
  async index({ response }: HttpContext) {
    try {
      const settings = await Setting.all();
      return response.json({
        status: 'success',
        data: settings,
        message: 'Settings retrieved successfully',
      });
    } catch (error) {
      console.error('Error fetching settings:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch settings',
        error: error.message,
      });
    }
  }

  // Shows a specific global setting by name
  async show({ response, params }: HttpContext) {
    try {
      const setting = await Setting.findBy('name', params.name);
      if (!setting) return response.status(404).json({ status: 'error', message: 'Setting not found' });
      return response.json({
        status: 'success',
        data: setting,
        message: 'Setting retrieved successfully',
      });
    } catch (error) {
      console.error('Error fetching setting:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch setting',
        error: error.message,
      });
    }
  }

  // Creates a new global setting
  async store({ request, response }: HttpContext) {
    try {
      const payload = await request.validateUsing(updateSettingValidator);
      const { name } = request.only(['name']);
      const setting = await Setting.create({
        name,
        options: payload.options,
      });
      return response.status(201).json({
        status: 'success',
        data: setting,
        message: 'Setting created successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') return response.status(400).json({ status: 'error', message: 'Validation failed', errors: error.messages });
      console.error('Error creating setting:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to create setting',
        error: error.message,
      });
    }
  }

  // Updates a global setting
  async update({ request, response, params }: HttpContext) {
    try {
      const payload = await request.validateUsing(updateSettingValidator);
      const setting = await Setting.updateOrCreate(
        { name: params.name },
        {
          name: params.name,
          options: payload.options,
        }
      );
      return response.json({
        status: 'success',
        data: setting,
        message: 'Setting updated successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') return response.status(400).json({ status: 'error', message: 'Validation failed', errors: error.messages });
      console.error('Error updating setting:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update setting',
        error: error.message,
      });
    }
  }

  // Deletes a global setting
  async destroy({ params, response }: HttpContext) {
    try {
      const setting = await Setting.findBy('name', params.name);
      if (!setting) return response.status(404).json({ status: 'error', message: 'Setting not found' });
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