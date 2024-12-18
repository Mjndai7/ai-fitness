import Setting from '#models/setting';
import type { HttpContext } from '@adonisjs/core/http';
import { updateSettingValidator } from '#validators/setting';

export default class SettingsController {
  // Fetch all settings
  async index({ response }: HttpContext) {
    try {
      const settings = await Setting.all();
      return response.json(settings);
    } catch (error) {
      return response.status(500).json({ error: 'Failed to fetch settings' });
    }
  }

  // Show a specific setting
  async show({ response, params }: HttpContext) {
    const page = params.page;
    try {
      const setting = await Setting.findBy('name', page);
      if (!setting) {
        return response.status(404).json({ error: 'Setting not found' });
      }
      return response.json(setting);
    } catch (error) {
      return response.status(500).json({ error: 'Failed to fetch setting' });
    }
  }

  // Update a specific setting
  async update({ request, response, params }: HttpContext) {
    const page = params.page;

    try {
      // Validate the request data using the updateSettingValidator
      const payload = await updateSettingValidator.validate(request.body());

      switch (page) {
        case 'profile':
          // Ensure payload.details is an object
          const details = typeof payload.details === 'string' ? { info: payload.details } : payload.details;

          await Setting.updateOrCreate(
            { name: page },
            { name: payload.name, options: details }
          );
          return response.json({ message: 'Profile updated successfully' });

        case 'password':
          // Handle password update logic
          return response.json({ message: 'Password updated successfully' });

        default:
          return response.status(400).json({ error: 'Invalid setting page' });
      }
    } catch (error) {
      if (error.messages) {
        return response.status(400).json({ errors: error.messages });
      }
      return response.status(500).json({ error: 'Failed to update setting' });
    }
  }
}
