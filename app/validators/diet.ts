import vine from '@vinejs/vine';
import { DateTime } from 'luxon';

// Enum values with type safety
const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'] as const;
const nutritionChallenges = [
  'weight loss',
  'muscle gain',
  'maintain weight',
  'increase fiber',
  'low sodium',
  'low sugar',
  'increase iron'
] as const;
const dietaryPreferences = [
  'balance diet',
  'lowcarb',
  'high protein',
  'vegetarian',
  'vegan',
  'paleo',
  'keto'
] as const;

export const dietValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(3).optional(),
    details: vine.string().trim().escape().nullable().optional(),
    mealType: vine.enum(mealTypes).optional(),
    day: vine.date({ formats: ['yyyy-MM-dd'] }).transform((value) => DateTime.fromJSDate(value)).optional(),
    calories: vine.number().min(1).max(5000).optional(),
    fats: vine.number().min(1).max(5000).optional(),
    proteins: vine.number().min(0).max(500).nullable().optional(),
    carbs: vine.number().min(0).max(500).nullable().optional(),
    nutritionChallenges: vine.array(vine.enum(nutritionChallenges)),
    dietaryPreferences: vine.array(vine.enum(dietaryPreferences)),
    waterIntake: vine.number().min(1).max(20).optional(),
  })
);

export const updateDietValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(3).optional(),
    details: vine.string().trim().escape().nullable().optional(),
    mealType: vine.enum(mealTypes).optional(),
    day: vine.date({ formats: ['yyyy-MM-dd'] }).transform((value) => DateTime.fromJSDate(value)).optional(),
    calories: vine.number().min(1).max(5000).optional(),
    fats: vine.number().min(1).max(5000).optional(),
    proteins: vine.number().min(0).max(500).nullable().optional(),
    carbs: vine.number().min(0).max(500).nullable().optional(),
    nutritionChallenge: vine.array(vine.enum(nutritionChallenges)).optional(),
    dietaryPreference: vine.enum(dietaryPreferences).optional(),
    waterIntake: vine.number().min(1).max(20).optional(),
  })
);
