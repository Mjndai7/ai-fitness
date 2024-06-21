import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { randomInt } from 'node:crypto'
import axios from 'axios'
import env from '#start/env'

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

      console.log('otp', otp)

      await user.merge({ otp }).save()

      // Send the OTP to the user's WhatsApp number
      axios
        .post(
          'https://partner.elloe.ai/api/subscriber/send-whatsapp-template',
          {
            user_ns: 'f23754u90591743',
            content: {
              namespace: '7458b518_f05f_4647_87de_23c3571badc0',
              name: 'mybuddy_otp',
              lang: 'en',
              params: {
                'BODY_{{1}}': otp,
                'URL_1': otp,
              },
            },
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'Authorization':
                'Bearer ' +
                env.get(
                  'ELLOE_API_KEY',
                  'fIiKc7O8WOWoD6shFP1fscIkpXu6Qps7Isi1NdrZaDMoUPQrL3rNlTWXtjHq'
                ),
            },
          }
        )
        .then((res) => {
          console.log(res.data)
        })
        .catch((err) => {
          console.log({ err })
        })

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
