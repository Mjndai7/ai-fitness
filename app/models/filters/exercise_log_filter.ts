import { BaseModelFilter } from 'adonis-lucid-filter'
import type { ModelQueryBuilderContract } from '@adonisjs/lucid/types/model'
import ExerciseLog from '#models/exercise_log'

export default class ExerciseLogFilter extends BaseModelFilter {
  declare $query: ModelQueryBuilderContract<typeof ExerciseLog>

  name(value: string): void {
    this.$query.where('name', value)
  }
}
