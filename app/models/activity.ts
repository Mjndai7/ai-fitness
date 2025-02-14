import { DateTime } from 'luxon';
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import ActivityFilter from './filters/activity_filter.js';
import User from './user.js';
import Diet from './diet.js';
import Challenge from './challenge.js';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';

export default class Activity extends compose(BaseModel, Filterable) {
  static $filter = () => ActivityFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare userId: number;

  @column()
  declare category: 'food' | 'workout';

  @column()
  declare dietId: number | null;

  @column()
  declare challengeId: number | null;

  @column()
  declare details: string;

  @column()
  declare meta: Record<string, any> | null;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  // Belongs to User
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  // Belongs to Diet
  @belongsTo(() => Diet)
  declare diet: BelongsTo<typeof Diet>;

  // Belongs to Challenge
  @belongsTo(() => Challenge)
  declare challenge: BelongsTo<typeof Challenge>;
}
