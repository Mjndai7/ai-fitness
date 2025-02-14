import { DateTime } from 'luxon';
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm';
import { Filterable } from 'adonis-lucid-filter';
import { compose } from '@adonisjs/core/helpers';
import PlanFilter from './filters/plan_filter.js';
import User from '#models/user';
import Profile from '#models/profile';
import Diet from '#models/diet';
import Allergy from '#models/allergy';
import Goal from '#models/goal';
import Challenge from '#models/challenge';
import MealLog from '#models/meal_log';
import ExerciseLog from '#models/exercise_log'
import type { BelongsTo } from '@adonisjs/lucid/types/relations';

export default class Plan extends compose(BaseModel, Filterable) {
  static $filter = () => PlanFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare userId: number;

  @column()
  declare profileId: number;

  @column()
  declare type: string;

  @column()
  declare name: string;

  @column()
  declare details: string;

  @column()
  declare duration: number;

  @column()
  declare hasHealthIssues: boolean;

  @column()
  declare healthIssuesDetails: string;

  @column()
  declare dietId: number;

  @column()
  declare allergyId: number;

  @column()
  declare goalId: number;

  @column()
  declare challengeId: number;

  @column()
  declare mealLogId: number;

  @column()
  declare exerciseLogId: number;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @belongsTo(() => Profile)
  declare profile: BelongsTo<typeof Profile>;

  @belongsTo(() => Diet)
  declare diet: BelongsTo<typeof Diet>;

  @belongsTo(() => Allergy)
  declare allergy: BelongsTo<typeof Allergy>;

  @belongsTo(() => Goal)
  declare goal: BelongsTo<typeof Goal>;

  @belongsTo(() => Challenge)
  declare challenge: BelongsTo<typeof Challenge>;

  @belongsTo(() => MealLog)
  declare mealLog: BelongsTo<typeof MealLog>; 

  @belongsTo(() => ExerciseLog)
  declare exerciseLog: BelongsTo<typeof ExerciseLog>;
}
