import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
  protected tableName = 'goals';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.enum('category', ['diet', 'challenge']).notNullable();
      table.integer('diet_id').unsigned().nullable().references('id').inTable('diets').onDelete('CASCADE');
      table.integer('challenge_id').unsigned().nullable().references('id').inTable('challenges').onDelete('CASCADE');
      table.enum('primary_focus', ['lose weight', 'build muscle', 'keep fit']).notNullable();
      table.integer('target_caloric_intake').nullable();
      table.integer('target_caloric_deficit').nullable();
      table.integer('target_reps').nullable();
      table.integer('target_distance_km').nullable();
      table.integer('timeframe_days').unsigned().nullable();
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    }); 
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}
