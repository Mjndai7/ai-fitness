// Allergies table
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
  protected tableName = 'allergies';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');
      table.enum('food_allergies_intolerances', [
        'none',
        'dairy',
        'eggs',
        'nuts',
        'soy',
        'wheat',
        'shellfish',
        'gluten',
        'lactose'
      ]).notNullable();
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}