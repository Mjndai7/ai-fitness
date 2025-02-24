import { DateTime } from 'luxon';
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import GoalFilter from './filters/goal_filter.js';
import User from './user.js';
import type { ManyToMany } from '@adonisjs/lucid/types/relations';

export default class Goal extends compose(BaseModel, Filterable) {
  static $filter = () => GoalFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare category: 'diet' | 'challenge' | null;

  @column()
  declare dietId: number | null;

  @column()
  declare challengeId: number | null;

  @column()
  declare primaryFocus: 'lose weight' | 'build muscle' | 'keep fit' | null;

  @column()
  declare targetCaloricIntake: number | null;

  @column()
  declare targetCaloricDeficit: number | null;

  @column()
  declare targetReps: number | null;

  @column()
  declare targetDistanceKm: number | null;

  @column()
  declare timeframeDays: number | null;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  // Many-to-Many Relationship with Users
  @manyToMany(() => User, {
    pivotTable: 'user_goals',
    pivotTimestamps: true
  })
  declare users: ManyToMany<typeof User>;
}
