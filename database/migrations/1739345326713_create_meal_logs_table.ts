import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'meal_logs'
  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().nullable().references('id').inTable('users').onDelete('CASCADE')
      table.integer('diet_id').unsigned().nullable().references('id').inTable('diets').onDelete('CASCADE')
      table.integer('goal_id').unsigned().nullable().references('id').inTable('goals').onDelete('CASCADE')
      table.date('date').notNullable()
      table.enum('meal_type', ['breakfast', 'lunch', 'dinner', 'snack']).notNullable()
      table.string('food_name', 255).notNullable()
      table.string('portion_size', 255).notNullable()
      table.integer('calories').notNullable()
      table.integer('proteins').notNullable()
      table.integer('carbs').notNullable()
      table.integer('fats').notNullable()
      table.integer('fiber').nullable()
      table.integer('vitamin_a').nullable()
      table.integer('vitamin_c').nullable()
      table.integer('calcium').nullable()
      table.integer('iron').nullable()
      table.timestamp('created_at').defaultTo(this.now()).notNullable()
      table.timestamp('updated_at').defaultTo(this.now()).nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}