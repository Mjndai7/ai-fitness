import axios from 'axios'
import env from '#start/env'

export default class Elloe {
  static async sendOTP(whatsapp: string, otp: string, firstName?: string) {
    try {
      const response = await axios.post(
        'https://partner.elloe.ai/api/iwh/f62c6e5e271ca22fcf36c89ff6324fd2',
        {
          otp: otp,
          user_id: whatsapp,
          name: firstName || 'User', // Use 'User' if name is not provided
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + env.get('ELLOE_API_KEY'),
          },
        }
      )
      console.log(`OTP sent to user_id: ${whatsapp}`)
      console.log(response.data)
    } catch (err) {
      console.error('Error sending OTP:', err)
    }
  }
}