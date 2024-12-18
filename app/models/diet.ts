import { DateTime } from 'luxon';
import { BaseModel, column } from '@adonisjs/lucid/orm';
import { compose } from '@adonisjs/core/helpers';
import { Filterable } from 'adonis-lucid-filter';
import DietFilter from './filters/diet_filter.js';

export default class Diet extends compose(BaseModel, Filterable) {
  static $filter = () => DietFilter;

  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare name: string;

  @column()
  declare details: string | null;

  @column()
  declare calories: number;

  @column()
  declare proteins: number | null;

  @column()
  declare carbs: number | null;

  @column()
  declare mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';

  @column.date({
    prepare: (value: string | DateTime | null) =>
      value instanceof DateTime ? value.toISODate() : value ? DateTime.fromISO(value).toISODate() : null,
    consume: (value: string) => (value ? DateTime.fromISO(value) : null),
  })
  declare day: DateTime | null; // Changed from mealDate to day

  @column()
  declare waterIntake: number;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;
}
