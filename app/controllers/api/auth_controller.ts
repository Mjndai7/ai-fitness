import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { randomInt } from 'node:crypto'

export default class AuthController {
  /**
   * @otp
   *
   * @summary Send OTP
   * @description Sends an OTP to the user's WhatsApp number
   *
   * @requestBody {"phone": ""}
   * @response 200 {"message": "OTP sent to your WhatsApp number"}
   */
  async otp({ request, response }: HttpContext) {
    const { phone } = request.only(['phone'])
    const user = await User.findByOrFail('phone', phone)

    // Generate random 6 digit OTP with crypto
    const otp = randomInt(100000, 999999).toString()

    console.log('otp', otp)

    await user.merge({ otp }).save()

    return response.json({ message: 'OTP sent to your WhatsApp number' })
  }

  /**
   * @store
   *
   * @summary Login
   * @description Logins the user with the provided credentials
   *
   * @requestBody {"phone": "", "otp": ""}
   * @response 200 {"message": "You are logged in"}
   */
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
