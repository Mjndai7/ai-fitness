import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import Goal from '#models/goal'

export default class GoalFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof Goal>

  name(value: string): void {
    this.$query.where('name', value)
  }
}
