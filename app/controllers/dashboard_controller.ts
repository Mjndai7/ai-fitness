import type { HttpContext } from '@adonisjs/core/http'

export default class dashboardController {
  async index({ inertia }: HttpContext) {
    return inertia.render('dashboard')
  }
}
