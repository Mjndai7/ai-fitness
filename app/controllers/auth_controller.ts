// app/controllers/auth_controller.ts
import { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async logout({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.redirect('/login') // or wherever you want to send the user
  }
}
