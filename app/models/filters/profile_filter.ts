
import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import Profile from '#models/profile'

export default class ProfileFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof Profile>

  name(value: string): void {
    this.$query.where('name', value)
  }
}