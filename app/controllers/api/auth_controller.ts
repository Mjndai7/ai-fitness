import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { randomInt } from 'node:crypto'
import Elloe from '#services/elloe'
import { registerUserValidator } from '#validators/user'

export default class AuthController {
  /**
   * @register
   *
   * @summary Register
   * @description Registers a new user with the provided credentials
   *
   * @requestBody {"name": "", "email": "", "phone": "", "userNs": "", "primaryGoal": "", "gender": "", "age": "", "currentWeight": "", "targetWeight": "", "height": "", "activityLevel": "", "nutritionChallenge": "", "dietaryPreference": "", "foodAllergiesIntolerances": "", "myBuddyRefer": ""}
   * @responseBody 200 - {"message": "User registered successfully"}
   */
  async register({ request, response }: HttpContext) {
    const { phone } = await request.validateUsing(registerUserValidator)

    const user = await User.create({ phone })

    return response.json({ message: 'User registered successfully', user })
  }

  /**
   * @otp
   *
   * @summary Send OTP
   * @description Sends an OTP to the user's WhatsApp number
   *
   * @requestBody {"phone": ""}
   * @responseBody 200 - {"message": "OTP sent to your WhatsApp number"}
   */
  async otp({ request, response }: HttpContext) {
    const { phone } = request.only(['phone'])
    const user = await User.findByOrFail('phone', phone)

    // Generate random 6 digit OTP with crypto
    const otp = randomInt(100000, 999999).toString()

    await user.merge({ otp }).save()

    // Send the OTP to the user's WhatsApp number
    await Elloe.sendOTP(otp)

    return response.json({ message: 'OTP sent to your WhatsApp number' })
  }

  /**
   * @store
   *
   * @summary Login
   * @description Logins the user with the provided credentials
   *
   * @requestBody {"phone": "", "otp": ""}
   * @responseBody 200 - {"message": "You are logged in"}
   */
  async store({ request, auth, response }: HttpContext) {
    if (auth.isAuthenticated) {
      return response.json({ message: 'You are already logged in' })
    }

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
    const token = await User.accessTokens.create(user)

    /**
     * Step 4: Send them to a protected route
     */
    return response.json({ token, user })
  }
}
