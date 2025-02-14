import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'activities'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().references('id').inTable('users')
      table.enum('category', ['food', 'workout'])
      table.integer('diet_id').unsigned().nullable().references('id').inTable('diets').onDelete('CASCADE');
      table.integer('challenge_id').unsigned().nullable().references('id').inTable('challenges').onDelete('CASCADE');
      table.text('details')
      table.jsonb('meta').nullable()

      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
