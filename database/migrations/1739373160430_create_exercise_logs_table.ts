import { BaseSchema } from '@adonisjs/lucid/schema';

export default class ExerciseLogs extends BaseSchema {
  protected tableName = 'exercise_logs';

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.integer('challenge_id').unsigned().nullable().references('id').inTable('challenges').onDelete('CASCADE');
      table.integer('goal_id').unsigned().nullable().references('id').inTable('goals').onDelete('CASCADE');
      table.date('date').notNullable();
      table.integer('duration_minutes').notNullable();
      table.integer('calories_burnt').notNullable();
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  public async down() {
    this.schema.dropTable(this.tableName);
  }
}
