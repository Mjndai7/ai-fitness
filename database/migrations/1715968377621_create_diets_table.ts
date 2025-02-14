// Diets table
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
  protected tableName = 'diets';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.string('name', 255).notNullable();
      table.string('details', 255).nullable();     
      table.enum('meal_type', ['breakfast', 'lunch', 'dinner', 'snack']).notNullable();
      table.date('day').notNullable();
      table.integer('calories').notNullable();
      table.integer('proteins').nullable();
      table.integer('carbs').nullable();
      table.integer('fats').nullable();
      table.enum('nutrition_challenge', [
        'weight loss',
        'muscle gain',
        'maintain weight',
        'increase fiber',
        'low sodium',
        'low sugar',
        'increase iron'
      ]).notNullable();
      table.enum('dietary_preference', [
        'balance diet',
        'lowcarb',
        'high protein',
        'vegetarian',
        'vegan',
        'paleo',
        'keto'
      ]).notNullable();
      table.integer('water_intake').defaultTo(8).notNullable();
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}