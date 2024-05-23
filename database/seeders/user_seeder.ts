import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'

export default class extends BaseSeeder {
  async run() {
    const superAdmin = await User.create({
      firstName: 'Elloe',
      lastName: 'AI',
      email: 'elloe@elloe.ai',
      phone: '254712345678',
      whatsapp: '254712345678',
      gender: 'female',
      origin: 'instagram',
      dob: DateTime.fromJSDate(new Date('1990-01-01')),
    })

    await superAdmin.syncRoles('super admin')
  }
}
