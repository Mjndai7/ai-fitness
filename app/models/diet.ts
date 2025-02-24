import { DateTime } from 'luxon';
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import DietFilter from './filters/diet_filter.js';
import User from './user.js';
import type { ManyToMany } from '@adonisjs/lucid/types/relations';

export default class Diet extends compose(BaseModel, Filterable) {
  static $filter = () => DietFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare name: string | null; // Nullable
  @column()
  declare details: string | null;

  @column()
  declare mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null; // Nullable
  @column.date({
    prepare: (value: string | DateTime | null) =>
      value instanceof DateTime ? value.toISODate() : value ? DateTime.fromISO(value).toISODate() : null,
    consume: (value: string) => (value ? DateTime.fromISO(value) : null),
  })
  declare day: DateTime | null;

  @column()
  declare calories: number | null; // Nullable
  
  @column()
  declare proteins: number | null;

  @column()
  declare carbs: number | null;

  @column()
  declare fats: number | null;

  @column()
  declare nutritionChallenge: 'weight loss' | 'muscle gain' | 'maintain weight' | 'increase fiber' | 'low sodium' | 'low sugar' | 'increase iron' | null; // Nullable
  
  @column()
  declare dietaryPreference: 'balance diet' | 'lowcarb' | 'high protein' | 'vegetarian' | 'vegan' | 'paleo' | 'keto' | null; // Nullable
  
  @column()
  declare waterIntake: number | null;
  
  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  // Many-to-Many Relationship with Users
  @manyToMany(() => User, {
    pivotTable: 'user_diets',
    pivotTimestamps: true
  })
  declare users: ManyToMany<typeof User>;
}
