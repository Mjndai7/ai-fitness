import vine from '@vinejs/vine';
import { DateTime } from 'luxon';

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'] as const;

export const createMealLogValidator = vine.compile(
  vine.object({
      date: vine
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .transform((value) => DateTime.fromISO(value)),
    foodName: vine.string().trim().minLength(3),
    mealType: vine.enum(mealTypes),
    portionSize: vine.string().trim().minLength(1),
    calories: vine.number().min(1).max(5000),
    proteins: vine.number().min(0).max(500).nullable(),
    carbs: vine.number().min(0).max(500).nullable(),
    fiber: vine.number().min(1).max(5000),
    vitaminA: vine.number().min(0).max(500).nullable(),
    vitaminC: vine.number().min(0).max(500).nullable(),
    fats: vine.number().min(1).max(5000),
    calcium: vine.number().min(0).max(500).nullable(),
    iron: vine.number().min(0).max(500).nullable(),
    goalId: vine.number().optional(),
    dietId: vine.number().optional(),
    mealId: vine.number().optional(), // Added to match Zod schema
  })
);

export const updateMealLogValidator = vine.compile(
    vine.object({
      date: vine
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/)
        .transform((value) => DateTime.fromISO(value)),
    foodName: vine.string().trim().minLength(3),
    mealType: vine.enum(mealTypes),
    portionSize: vine.string().trim().minLength(1),
    calories: vine.number().min(1).max(5000),
    proteins: vine.number().min(0).max(500).nullable(),
    carbs: vine.number().min(0).max(500).nullable(),
    fiber: vine.number().min(1).max(5000),
    vitaminA: vine.number().min(0).max(500).nullable(),
    vitaminC: vine.number().min(0).max(500).nullable(),
    fats: vine.number().min(1).max(5000),
    calcium: vine.number().min(0).max(500).nullable(),
    iron: vine.number().min(0).max(500).nullable(),
    goalId: vine.number().optional(),
    dietId: vine.number().optional(),
    mealId: vine.number().optional(),
  })
);