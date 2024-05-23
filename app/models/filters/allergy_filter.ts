
import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import Allergy from '#models/allergy'

export default class AllergyFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof Allergy>

  name(value: string): void {
    this.$query.where('name', value)
  }
}