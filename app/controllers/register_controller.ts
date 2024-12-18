import User from '#models/user';
import { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import { registerUserValidator } from '#validators/user';

export default class RegisterController {
  /**
   * @index
   *
   * @summary Send OTP to the user's WhatsApp number
   */
  async index({ auth, request, response, inertia }: HttpContext) {
    if (request.method() === 'POST') {
      /**
       * Step 1: Validate and get credentials from the request body
       */
      const payload = await request.validateUsing(registerUserValidator);

      /**
       * Step 2: Create a new user with the validated data
       */
      const user = await User.create({
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        phone: payload.phone,
        whatsapp: payload.whatsapp,
        gender: payload.gender,
        dob: DateTime.fromISO(payload.dob), // Convert string to DateTime
      });

      /**
       * Step 3: Login user
       */
      await auth.use('web').login(user);

      /**
       * Step 4: Send them to a protected route
       */
      return response.redirect('/');
    } else {
      return inertia.render('auth/register');
    }
  }
}
