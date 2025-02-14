import { DateTime } from 'luxon';
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import AllergyFilter from './filters/allergy_filter.js';
import User from './user.js';
import type { ManyToMany } from '@adonisjs/lucid/types/relations';

export default class Allergy extends compose(BaseModel, Filterable) {
  static $filter = () => AllergyFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare foodAllergiesIntolerances: 'none' | 'dairy' | 'eggs' | 'nuts' | 'soy' | 'wheat' | 'shellfish' | 'gluten' | 'lactose';

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  // Many-to-Many Relationship with Users
  @manyToMany(() => User, {
    pivotTable: 'user_allergies',
    pivotTimestamps: true
  })
  declare users: ManyToMany<typeof User>;
}
