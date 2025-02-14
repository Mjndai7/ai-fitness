// Users table
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
  protected tableName = 'users';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable();
      table.string('first_name').notNullable();
      table.string('last_name').notNullable();
      table.string('email', 254).notNullable().unique();
      table.string('whatsapp', 20).notNullable().unique();
      table.string('otp').nullable();
      table.timestamp('otp_generated_at').nullable();
      table.enum('gender', ['male', 'female']).notNullable();
      table.enum('my_buddy_referrer', [
        'social media',
        'community chat/forum',
        'search engine',
        'referral',
        'other'
      ]).defaultTo('other');
      table.boolean('terms_accepted').notNullable();
      table.boolean('privacy_policy_accepted').notNullable();
      table.date('dob').nullable();
      table.string('user_ns').nullable();
      table.timestamp('created_at').defaultTo(this.now()).notNullable();
      table.timestamp('updated_at').defaultTo(this.now()).nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}