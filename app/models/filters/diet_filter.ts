import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import Diet from '#models/diet'

export default class DietFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof Diet>

  name(value: string): void {
    this.$query.where('name', value)
  }
}

