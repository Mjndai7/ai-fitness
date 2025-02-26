import { BaseSchema } from '@adonisjs/lucid/schema'

export default class DietsSchema extends BaseSchema {
  protected tableName = 'diets'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.string('name', 255).nullable()
      table.text('details').nullable()
      table.enum('meal_type', ['breakfast', 'lunch', 'dinner', 'snack']).nullable()
      table.date('day').nullable().comment('Date in YYYY-MM-DD format')
      table.integer('calories').nullable()
      table.integer('proteins').nullable()
      table.integer('carbs').nullable()
      table.integer('fats').nullable()
      table
        .enum('nutrition_challenge', [
          'weight loss',
          'muscle gain',
          'maintain weight',
          'increase fiber',
          'low sodium',
          'low sugar',
          'increase iron'
        ])
        .nullable()
      table
        .enum('dietary_preference', [
          'balance diet',
          'lowcarb',
          'high protein',
          'vegetarian',
          'vegan',
          'paleo',
          'keto'
        ])
        .nullable()
      table.integer('water_intake').nullable().defaultTo(8)
      table.timestamp('created_at').notNullable().defaultTo(this.now())
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}