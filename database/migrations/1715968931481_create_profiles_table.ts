// Profiles table
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
  protected tableName = 'profiles';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.integer('user_id').unsigned().references('id').inTable('users');
      table.decimal('current_weight', 6, 2).notNullable();
      table.decimal('target_weight', 6, 2).notNullable();
      table.integer('age').nullable();

      table.enum('activity_level', ['sedentary', 'light', 'moderate', 'active', 'very active']).nullable();
      table.enum('has_equipment', ['yes', 'no']).nullable();
      table.enum('does_exercise', ['yes', 'no']).nullable();
      table.text('restrictions').nullable();
      table.text('notes').nullable();

      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}