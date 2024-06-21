import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import { compose } from '@adonisjs/core/helpers'
import { Filterable } from 'adonis-lucid-filter'
import ActivityFilter from './filters/activity_filter.js'

export default class Activity extends compose(BaseModel, Filterable) {
  static $filter = () => ActivityFilter
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare userId: number

  @column()
  // enum('food', 'workout')
  declare category: string

  @column()
  declare details: string

  @column()
  declare meta: Record<string, any>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
