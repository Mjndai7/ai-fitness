import Setting from '#models/setting'
import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class SettingsController {
  async index({ inertia }: HttpContext) {
    return inertia.render('settings/page')
  }

  async show({ inertia, params }: HttpContext) {
    const page = params.page

    return inertia.render(`settings/${page}`)
  }

  async update({ request, response, params }: HttpContext) {
    const page = params.page
    const { name, options } = request.only(['name', 'options'])

    switch (page) {
      case 'profile':
        await Setting.updateOrCreate(
          {
            name: page,
          },
          {
            name,
            options,
          }
        )

        return response.redirect('/settings/profile')
      case 'password':
        return response.redirect('/settings/password')
      default:
        return response.redirect('/settings')
    }
  }
}
