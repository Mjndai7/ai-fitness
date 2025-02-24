// Challenges table
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class Challenges extends BaseSchema {
  protected tableName = 'challenges';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.string('name', 255).nullable();
      table.string('details', 255).nullable();
      table.enum('preferred_exercise', ['cardio', 'strength training', 'flexibility', 'balance']).nullable();
      table.string('body_part', 100).nullable();
      table.time('duration').nullable();
      table.date('scheduled_day').nullable();
      table.time('scheduled_time').nullable();
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}