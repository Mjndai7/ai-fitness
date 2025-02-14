// Challenges table
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class Challenges extends BaseSchema {
  protected tableName = 'challenges';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.string('name', 255).notNullable();
      table.string('details', 255).nullable();
      table.enum('preferred_exercise', ['cardio', 'strength training', 'flexibility', 'balance']).notNullable();
      table.string('body_part', 100).nullable();
      table.time('duration').nullable();
      table.date('scheduled_day').notNullable();
      table.time('scheduled_time').notNullable();
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}