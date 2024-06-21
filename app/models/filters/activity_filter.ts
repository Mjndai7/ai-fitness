import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import Activity from '#models/activity'

export default class ActivityFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof Activity>

  s(value: string): void {
    this.$query.whereILike('name', `%${value}%`)
  }
}
