import { BaseSchema } from '@adonisjs/lucid/schema';

export default class Plans extends BaseSchema {
  protected tableName = 'plans';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
      table.integer('profile_id').unsigned().references('id').inTable('profiles').onDelete('SET NULL');
      table.enum('type', ['meal', 'exercise']).notNullable(); // Plan type
      table.string('name', 255).notNullable();
      table.text('details').nullable();
      table.integer('duration').notNullable(); // Duration in days or minutes
      table.boolean('has_health_issues').defaultTo(false);
      table.string('health_issues_details', 255).nullable();
      table.integer('diet_id').unsigned().references('id').inTable('diets').onDelete('SET NULL');
      table.integer('allergy_id').unsigned().references('id').inTable('allergies').onDelete('SET NULL');
      table.integer('goal_id').unsigned().references('id').inTable('goals').onDelete('SET NULL');
      table.integer('challenge_id').unsigned().references('id').inTable('challenges').onDelete('SET NULL');
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.integer('meal_log_id').unsigned().references('id').inTable('meal_logs').onDelete('SET NULL');
      table.integer('exercise_log_id').unsigned().references('id').inTable('exercise_logs').onDelete('SET NULL');
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}
