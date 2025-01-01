import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'

export default class RegisterController {
  /**
   * @index
   *
   * @summary Send OTP to the user's WhatsApp number
   */
  async index({ auth, request, response, inertia }: HttpContext) {
    if (request.method() === 'POST') {
      /**
       * Step 1: Get credentials from the request body
       */
      const { firstName, lastName, email, phone, whatsapp } = request.all()

      /**
       * Step 2: Verify credentials
       */
      const user = await User.create({ firstName, lastName, email, phone, whatsapp })

      /**
       * Step 3: Login user
       */
      await auth.use('web').login(user)

      /**
       * Step 4: Send them to a protected route
       */
      response.redirect('/login')
    } else {
      return inertia.render('auth/register')
    }
  }
}