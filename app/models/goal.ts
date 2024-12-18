import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import { compose } from '@adonisjs/core/helpers'
import { Filterable } from 'adonis-lucid-filter'
import GoalFilter from './filters/goal_filter.js'

export default class Goal extends compose(BaseModel, Filterable) {
  static $filter = () => GoalFilter

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare goalCategory: 'diets' | 'challenges'

  @column()
  declare goalDetails: string | null

  @column()
  declare image: object | null

  @column()
  declare timeTaken: number | null

  @column()
  declare targetCalories: number | null

  @column()
  declare currentCalories: number | null

  @column()
  declare targetCaloriesBurnt: number | null

  @column()
  declare targetRepsDistance: number | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
