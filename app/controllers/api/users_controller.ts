import type { HttpContext } from '@adonisjs/core/http';
import User from '#models/user';

export default class UsersApiController {
  // List all users (for admin purposes)
  public async index({ auth, response }: HttpContext) {
    await auth.authenticate(); // Ensure the user is authenticated

    const users = await User.all();

    return response.json({ users });
  }

  // View a specific user's profile
  public async show({ params, auth, response }: HttpContext) {
    await auth.authenticate(); // Ensure the user is authenticated

    try {
      const user = await User.findOrFail(params.id);
      return response.json({ user });
    } catch (error) {
      return response.status(404).json({ message: 'User not found' });
    }
  }

  // Delete a specific user's account
  public async destroy({ params, auth, response }: HttpContext) {
    await auth.authenticate(); // Ensure the user is authenticated

    try {
      const user = await User.findOrFail(params.id);
      await user.delete();

      return response.json({ message: 'User deleted successfully' });
    } catch (error) {
      return response.status(404).json({ message: 'User not found' });
    }
  }
}
