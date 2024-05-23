
import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import Plan from '#models/plan'

export default class PlanFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof Plan>

  name(value: string): void {
    this.$query.where('name', value)
  }
}