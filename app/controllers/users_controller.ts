import type { HttpContext } from '@adonisjs/core/http';
import User from '#models/user';

export default class UsersController {
  // List all users (for admin purposes)
  public async index({ auth, inertia }: HttpContext) {
    await auth.authenticate(); // Ensure the user is authenticated

    const users = await User.all();

    return inertia.render('users/index', { users });
  }

  // View a specific user's profile
  public async show({ params, auth, inertia }: HttpContext) {
    await auth.authenticate(); // Ensure the user is authenticated

    const user = await User.findOrFail(params.id);

    return inertia.render('users/show', { user });
  }

  // Delete a specific user's account
  public async destroy({ params, auth, response, inertia }: HttpContext) {
    try {
      await auth.authenticate(); // Ensure the user is authenticated

      const user = await User.findOrFail(params.id);
      await user.delete();

      return response.redirect().toRoute('users.index');
    } catch (error) {
      return inertia.render('errors/notFound', {
        message: 'User not found',
      });
    }
  }
}
