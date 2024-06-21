import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { randomInt } from 'node:crypto'
import axios from 'axios'
import env from '#start/env'

export default class AuthController {
  /**
   * @register
   *
   * @summary Register
   * @description Registers a new user with the provided credentials
   *
   * @requestBody {"name": "", "Email_Address": "", "phone": "", "user_ns": "", "primary_goal": "", "gender": "", "Age": "22", "Current_Weight": "", "target_weight": "66", "height": "150cm", "activity_level": "sitting most of the time", "nutrition_challenge": "Lactose ", "dietary_preference": "Balanced diet", "food_allergies_Intolerances": "Nuts", "MyBuddy_Refer": "Facebook"}
   * @response 200 {"message": "User registered successfully"}
   */
  async register({ request, response }: HttpContext) {
    const { phone } = request.only(['phone', 'password'])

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
   * @response 200 {"message": "OTP sent to your WhatsApp number"}
   */
  async otp({ request, response }: HttpContext) {
    const { phone } = request.only(['phone'])
    const user = await User.findByOrFail('phone', phone)

    // Generate random 6 digit OTP with crypto
    const otp = randomInt(100000, 999999).toString()

    await user.merge({ otp }).save()

    // Send the OTP to the user's WhatsApp number
    axios.post(
      'https://partner.elloe.ai/api/subscriber/send-whatsapp-template',
      {
        user_ns: 'f23754u90591743',
        content: {
          namespace: '7458b518_f05f_4647_87de_23c3571badc0',
          name: 'mybuddy_otp',
          lang: 'en',
          params: {
            'BODY_{{1}}': otp,
          },
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': 'Bearer ' + env.get('ELLOE_API_KEY'),
        },
      }
    )

    return response.json({ message: 'OTP sent to your WhatsApp number' })
  }

  /**
   * @otp
   *
   * @summary Send OTP
   * @description Sends an OTP to the user's WhatsApp number
   *
   * @requestBody {"phone": "", "otp", ""}
   * @response 200 {"message": "OTP sent to your WhatsApp number"}
   */
  async saveOtp({ request, response }: HttpContext) {
    const { phone, otp } = request.only(['phone', 'otp'])
    const user = await User.findByOrFail('whatsapp', phone)

    await user.merge({ otp }).save()

    return response.json({ success: true, message: 'OTP sent to your WhatsApp number' })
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
