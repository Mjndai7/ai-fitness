import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import MealLog from '#models/meal_log'

export default class MealLogFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof MealLog>

  name(value: string): void {
    this.$query.where('name', value)
  }
}
