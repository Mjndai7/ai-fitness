import { DateTime } from 'luxon';
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm';
import { Filterable } from 'adonis-lucid-filter';
import { compose } from '@adonisjs/core/helpers';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import User from '#models/user';
import Goal from '#models/goal';
import Challenge from '#models/challenge';
import ExerciseLogFilter from './filters/exercise_log_filter.js';

export default class ExerciseLog extends compose(BaseModel, Filterable) {
  static $filter = () => ExerciseLogFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare userId: number;

  @column()
  declare challengeId: number;

  @column()
  declare goalId: number;

  @column.date()
  declare date: DateTime;

  @column()
  declare durationMinutes: number;

  @column()
  declare caloriesBurnt: number;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @belongsTo(() => Challenge)
  declare challenge: BelongsTo<typeof Challenge>;

  @belongsTo(() => Goal)
  declare goal: BelongsTo<typeof Goal>;
}
