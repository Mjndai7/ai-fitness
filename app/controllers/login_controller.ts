import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { randomInt } from 'node:crypto'
import env from '#start/env'
import Elloe from '#services/elloe'

export default class LoginController {
  /**
   * @index
   *
   * @summary Send OTP to the user's WhatsApp number
   */
  async index({ request, response, inertia }: HttpContext) {
    if (request.method() === 'POST') {
      const { phone } = request.only(['phone'])
      const user = await User.findByOrFail('phone', phone)

      // Generate random 6 digit OTP with crypto
      const otp = randomInt(100000, 999999).toString()

      await user.merge({ otp }).save()

      if (env.get('NODE_ENV') === 'development') {
        console.log('otp', otp)
      } else {
        // Send the OTP to the user's WhatsApp number
        await Elloe.sendOTP(otp)
      }

      return response.redirect(`/login/otp?phone=${phone}`)
    } else {
      return inertia.render('auth/login')
    }
  }

  async store({ request, auth, response }: HttpContext) {
    /**
     * Step 1: Get credentials from the request body
     */
    const { phone, otp } = request.only(['phone', 'otp'])

    /**
     * Step 2: Verify credentials
     */
    const user = await User.verifyCredentials(phone, otp)

    /**
     * Step 3: Login user
     */
    await auth.use('web').login(user)

    /**
     * Step 4: Send them to a protected route
     */
    return response.redirect('/')
  }
}
