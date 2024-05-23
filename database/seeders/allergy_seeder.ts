import Allergy from '#models/allergy'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    await Allergy.createMany([
      {
        name: 'None',
        details: 'No allergies',
      },
      {
        name: 'Peanuts',
        details: 'Peanuts are a common allergen',
      },
      {
        name: 'Shellfish',
        details: 'Shellfish are a common allergen',
      },
      {
        name: 'Tree nuts',
        details: 'Tree nut allergy is a common allergy',
      },
      {
        name: 'Eggs',
        details: 'Eggs are a common allergen',
      },
      {
        name: 'Milk',
        details: 'Milk allergy is a common allergy',
      },
      {
        name: 'Fish',
        details: 'Fish allergy is a common allergy',
      },
      {
        name: 'Wheat',
        details: 'Wheat allergy is a common allergy',
      },
      {
        name: 'Soy',
        details: 'Soy allergy is a common allergy',
      },
      {
        name: 'Tomatoes',
        details: 'Tomato allergy is a common allergy',
      },
      {
        name: 'Pollen',
        details: 'Pollen allergy is a common allergy',
      },
      {
        name: 'Cat',
        details: 'Cat allergy is a common allergy',
      },
      {
        name: 'Dog',
        details: 'Dog allergy is a common allergy',
      },
    ])
  }
}
