import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'diets'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // Meal Information
      table.string('name', 255).notNullable()
      table.enum('meal_type', ['breakfast', 'lunch', 'dinner', 'snack']).notNullable()
      table.date('day').notNullable();  // Date meal is taken
      table.integer('calories').notNullable()
      table.integer('proteins').nullable()
      table.integer('carbs').nullable()

      table.string('details', 255).nullable()

      // Add water_intake column (in number of cups)
      table.integer('water_intake').defaultTo(8).notNullable()  // Default is 8 cups

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
