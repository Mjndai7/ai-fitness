import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import { Filterable } from 'adonis-lucid-filter'
import { compose } from '@adonisjs/core/helpers'
import PlanFilter from './filters/plan_filter.js'

export default class Plan extends compose(BaseModel, Filterable) {
  static $filter = () => PlanFilter
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare details: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
