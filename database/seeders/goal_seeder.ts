import Goal from '#models/goal'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    await Goal.createMany([
      {
        name: 'Healthy Eating',
        details: 'Eat a balanced diet of fruits, vegetables, whole grains, and lean proteins.',
        image: null,
      },
      {
        name: 'Regular Exercise',
        details: 'Incorporate regular physical activity into your daily routine.',
        image: null,
      },
      {
        name: 'Good Sleep',
        details: 'Get enough sleep to ensure optimal health and well-being.',
        image: null,
      },
      {
        name: 'Stress Management',
        details:
          'Practice stress management techniques to reduce stress and improve mental health.',
        image: null,
      },
      {
        name: 'Balanced Diet',
        details: 'Eat a balanced diet of fruits, vegetables, whole grains, and lean proteins.',
        image: null,
      },
      {
        name: 'Regular Exercise',
        details: 'Incorporate regular physical activity into your daily routine.',
        image: null,
      },
      {
        name: 'Good Sleep',
        details: 'Get enough sleep to ensure optimal health and well-being.',
        image: null,
      },
      {
        name: 'Stress Management',
        details:
          'Practice stress management techniques to reduce stress and improve mental health.',
        image: null,
      },
    ])
  }
}
