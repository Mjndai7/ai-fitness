import Diet from '#models/diet'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    //[
    // 'balanced',
    //   'lowCarb',
    //   'highProtein',
    //   'vegetarian',
    //   'vegan',
    //   'keto',
    //   'paleo',
    //   'mediterranean',
    //   'lowFat',
    //   'pescatarian',
    // ]

    await Diet.createMany([
      {
        name: 'balanced',
        details: 'balanced',
      },
      {
        name: 'lowCarb',
        details: 'lowCarb',
      },
      {
        name: 'highProtein',
        details: 'highProtein',
      },
      {
        name: 'vegetarian',
        details: 'vegetarian',
      },
      {
        name: 'vegan',
        details: 'vegan',
      },
      {
        name: 'keto',
        details: 'keto',
      },
      {
        name: 'paleo',
        details: 'paleo',
      },
      {
        name: 'mediterranean',
        details: 'mediterranean',
      },
      {
        name: 'lowFat',
        details: 'lowFat',
      },
      {
        name: 'pescatarian',
        details: 'pescatarian',
      },
    ])
  }
}
