import axios from 'axios'
import env from '#start/env'

export default class Elloe {
  static async sendOTP(otp: string) {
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
  }
}
