import type { HttpContext } from '@adonisjs/core/http';

export default class HomeController {
  async index({ inertia }: HttpContext) {
    return inertia.render('page', {
      title: 'Welcome to MyFitnessBuddy',
    });
  }
}
