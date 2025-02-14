import { DateTime } from 'luxon';
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import ProfileFilter from './filters/profile_filter.js';
import User from './user.js';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';

export default class Profile extends compose(BaseModel, Filterable) {
  static $filter = () => ProfileFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare userId: number;

  @column()
  declare currentWeight: number;

  @column()
  declare targetWeight: number;

  @column()
  declare age: number | null;

  @column()
  declare activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very active' | null;

  @column()
  declare hasEquipment: 'yes' | 'no' | null;

  @column()
  declare doesExercise: 'yes' | 'no' | null;

  @column()
  declare restrictions: string | null;

  @column()
  declare notes: string | null;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  // Belongs to User
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;
}
