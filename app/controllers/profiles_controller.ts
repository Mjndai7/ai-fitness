import Profile from '#models/profile';
import { createProfileValidator, updateProfileValidator } from '#validators/profile';
import type { HttpContext } from '@adonisjs/core/http';

export default class ProfilesController {
  // Displays the profile settings page
  async index({ inertia }: HttpContext) {
    const profile = await Profile.first(); // Assuming a single profile for simplicity

    return inertia.render('settings/page', { profile });
  }

  // Handles the creation of a new profile
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createProfileValidator);

    await Profile.create(payload);

    return response.redirect('/settings'); // Redirect back to the main settings page
  }

  // Shows the profile details, typically used for viewing or editing
  async show({ inertia }: HttpContext) {
    const profile = await Profile.firstOrFail(); // Assuming a single profile for simplicity

    return inertia.render('settings/page', { profile });
  }

  // Updates an existing profile
  async update({ request, response }: HttpContext) {
    const profile = await Profile.firstOrFail(); // Assuming a single profile for simplicity
    const payload = await request.validateUsing(updateProfileValidator);

    await profile.merge(payload).save();

    return response.redirect('/settings'); // Redirect back to the main settings page
  }

  // Deletes a profile
  async destroy({ response }: HttpContext) {
    const profile = await Profile.firstOrFail(); // Assuming a single profile for simplicity

    await profile.delete();

    return response.redirect('/settings'); // Redirect back to the main settings page
  }
}
