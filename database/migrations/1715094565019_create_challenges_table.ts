import { BaseSchema } from '@adonisjs/lucid/schema'

export default class Challenges extends BaseSchema {
  protected tableName = 'challenges'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('name', 255).notNullable()
      table.string('details', 255).nullable()

      // Exercise schedule fields
      table.string('exercise_type', 255).notNullable()
      table.string('body_part', 100).nullable();  
      table.time('duration').nullable(); 
      table.date('scheduled_day').notNullable()
      table.time('scheduled_time').notNullable()

     

      table.timestamp('created_at', { useTz: true }).defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
