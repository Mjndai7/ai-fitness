import { DateTime } from 'luxon';
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import ChallengeFilter from './filters/challenge_filter.js';
import type { ManyToMany } from '@adonisjs/lucid/types/relations';
import User from './user.js'

export default class Challenge extends compose(BaseModel, Filterable) {
  static $filter = () => ChallengeFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare name: string | null;

  @column()
  declare details: string | null;

  @column()
  declare preferredExercise: 'cardio' | 'strength training' | 'flexibility' | 'balance' | null;

  @column()
  declare bodyPart: string | null;

  @column({
    prepare: (value: string | null) => value,
    consume: (value: string) => value,
  })
  declare duration: string | null;

  @column.date({
    prepare: (value: string | DateTime | null) =>
      value instanceof DateTime ? value.toISODate() : value ? DateTime.fromISO(value).toISODate() : null,
    consume: (value: string | null) => (value ? DateTime.fromISO(value) : null),
  })
  declare scheduledDay: DateTime | null;

  @column({
    prepare: (value: string | DateTime | null) =>
      typeof value === 'string' ? value : value ? value.toFormat('HH:mm') : null,
    consume: (value: string | null) => (value ? DateTime.fromFormat(value, 'HH:mm') : null),
  })
  declare scheduledTime: DateTime | null;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  // Many-to-Many Relationship with Users
  @manyToMany(() => User, {
    pivotTable: 'user_challenges',
    pivotTimestamps: true
  })
  declare users: ManyToMany<typeof User>
}
