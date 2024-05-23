import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'profiles'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().references('id').inTable('users')
      table.integer('weight').nullable()
      table.integer('weight_goal').nullable()

      table.integer('height').nullable()
      table.integer('age').nullable()

      table.enum('active', ['yes', 'no']).nullable()
      table.enum('equipment', ['yes', 'no']).nullable()
      table.enum('exercise', ['yes', 'no']).nullable()
      table.enum('intolerance', ['gluten', 'lactose', 'none']).nullable()
      table.text('restrictions').nullable()
      table.text('notes').nullable()
      table.boolean('terms')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
