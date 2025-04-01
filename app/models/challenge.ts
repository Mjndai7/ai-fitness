import { DateTime } from 'luxon';
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import ChallengeFilter from './filters/challenge_filter.js';
import type { ManyToMany } from '@adonisjs/lucid/types/relations';
import User from './user.js';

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

  @column.date()
  declare scheduledDay: DateTime | null;

  @column({
    prepare: (value: string | null) => value, // Ensure the value is a string when saving
    consume: (value: string) => value, // Return as string when retrieving
  })
  declare scheduledTime: string | null; // Changed to string | null

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  @manyToMany(() => User, {
    pivotTable: 'user_challenges',
    pivotTimestamps: true,
  })
  declare users: ManyToMany<typeof User>;
}