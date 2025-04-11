import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'settings'

  async up() {
    // Drop any existing table (safety net)
    await this.schema.dropTableIfExists(this.tableName)

    // Create the new table
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('name', 255).nullable()
      table
        .enum('status', ['active', 'inactive', 'pending'], {
          useNative: true,
          enumName: 'setting_status',
        })
        .nullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
    this.schema.raw('DROP TYPE IF EXISTS setting_status')
  }
}