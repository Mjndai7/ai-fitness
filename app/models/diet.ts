import { DateTime } from 'luxon'
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm'
import { compose } from '@adonisjs/core/helpers'
import { Filterable } from 'adonis-lucid-filter'
import DietFilter from './filters/diet_filter.js'
import User from './user.js'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'

export default class Diet extends compose(BaseModel, Filterable) {
  static $filter = () => DietFilter
  
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string | null

  @column()
  declare details: string | null

  @column()
  declare mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null

  @column.date()
  declare day: DateTime | null

  @column()
  declare calories: number | null

  @column()
  declare proteins: number | null

  @column()
  declare carbs: number | null

  @column()
  declare fats: number | null

  @column()
  declare nutritionChallenge: string | null

  @column()
  declare dietaryPreference: string | null

  @column()
  declare waterIntake: number | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @manyToMany(() => User, {
    pivotTable: 'user_diets',
    pivotTimestamps: true
  })
  declare users: ManyToMany<typeof User>

  serializeExtras() {
    return {
      day: this.day?.toFormat('yyyy-MM-dd'),
    }
  }
}