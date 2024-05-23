
import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import Challenge from '#models/challenge'

export default class ChallengeFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof Challenge>

  name(value: string): void {
    this.$query.where('name', value)
  }
}