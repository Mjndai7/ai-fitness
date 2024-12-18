import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'goals'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      // General goal Information
      table.string('name', 255).notNullable()
      table.enum('goal_category', ['diets', 'challenges'])
      table.string('goal_details', 255).nullable()
      table.jsonb('image').nullable()
      table.integer('time_taken').nullable()

      // Diet goal specifics
      table.integer('target_calories').nullable()
      table.integer('current_calories').nullable()
      table.integer('target_calories_burnt').nullable();

      // Exercise goal specifics
      table.integer('target_reps_distance').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
