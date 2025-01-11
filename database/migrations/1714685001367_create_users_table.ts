import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
  protected tableName = 'users';

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable();
      table.string('first_name').nullable();
      table.string('last_name').nullable();
      table.string('email', 254).notNullable().unique();
      table.string('phone', 20).notNullable().unique();
      table.string('whatsapp', 20).nullable();
      table.string('otp').nullable();
      table.timestamp('otp_generated_at').nullable();
      table.enum('gender', ['male', 'female', 'other']).nullable();
      table.enum('origin', [
        'instagram', 'facebook', 'twitter', 'youtube', 'linkedin', 'pinterest',
        'snapchat', 'tiktok', 'reddit', 'whatsapp', 'telegram', 'discord',
        'referral', 'other'
      ]).defaultTo('other');
      table.date('dob').nullable();
      table.string('user_ns').nullable();
      table.string('primary_goal').nullable();
      table.string('current_weight').nullable();
      table.string('target_weight').nullable();
      table.string('height').nullable();
      table.string('activity_level').nullable();
      table.string('nutrition_challenge').nullable();
      table.string('dietary_preference').nullable();
      table.string('food_allergies_intolerances').nullable();
      table.string('my_buddy_refer').nullable();
      table.timestamp('created_at').notNullable();
      table.timestamp('updated_at').nullable();
    });
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}
