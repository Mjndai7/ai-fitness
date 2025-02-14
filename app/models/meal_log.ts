import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import { Filterable } from 'adonis-lucid-filter'
import { compose } from '@adonisjs/core/helpers'
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import User from '#models/user';
import Diet from '#models/diet';
import Goal from '#models/goal';
import MealLogFilter from './filters/meal_log_filter.js';

export default class MealLog extends compose(BaseModel, Filterable) {
  static $filter = () => MealLogFilter

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  declare dietId: number

  @column()
  declare goalId: number

  @column()
  declare date: DateTime

  @column()
  declare foodName: string

  @column()
  declare mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';

  @column()
  declare portionSize: string

  @column()
  declare calories: number

  @column()
  declare proteins: number

  @column()
  declare carbs: number

  @column()
  declare fats: number

  @column()
  declare fiber: number

  @column()
  declare vitaminA: number

  @column()
  declare vitaminC: number

  @column()
  declare calcium: number

  @column()
  declare iron: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => Diet)
  declare diet: BelongsTo<typeof Diet>

  @belongsTo(() => Goal)
  declare goal: BelongsTo<typeof Goal>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
