import axios from 'axios';
import env from '#start/env';

class ElloeService {
  private webhookUrl = 'https://partner.elloe.ai/api/iwh/38ff11c491cb5ebd1ed71d4c44a74563';

  async sendOTP(whatsapp: string, otp: string, firstName: string, email: string): Promise<void> {
    const payload = {
      first_name: firstName,
      email: email,
      whatsapp: whatsapp,
      message: `Hello ${firstName}, your OTP code is ${otp}. It is valid for 5 minutes.`,
    };

    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': 'Bearer ' + env.get('ELLOE_API_KEY'),
    };

    try {
      const response = await axios.post(this.webhookUrl, payload, { headers });
      console.log(`OTP sent to WhatsApp number: ${whatsapp}`);
      console.log('Elloe API response:', response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('Error response data:', error.response?.data);
      }
      console.error('Error sending OTP to WhatsApp:', error);
      throw new Error('Unable to send OTP to WhatsApp.');
    }
  }
}

export default new ElloeService();
