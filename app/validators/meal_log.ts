import vine from '@vinejs/vine'
import { DateTime } from 'luxon'

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'] as const;

export const createMealLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['yyyy-MM-dd'] }).transform((value) => DateTime.fromJSDate(value)).optional(),
    foodName: vine.string().trim().minLength(3).optional(),
    mealType: vine.enum(mealTypes).optional(),
    portionSize: vine.string().trim().minLength(3).optional(),
    calories: vine.number().min(1).max(5000).optional(),
    proteins: vine.number().min(0).max(500).nullable().optional(),
    carbs: vine.number().min(0).max(500).nullable().optional(),
    fiber: vine.number().min(1).max(5000).optional(),
    vitaminA: vine.number().min(0).max(500).nullable().optional(),
    vitaminC: vine.number().min(0).max(500).nullable().optional(),
    fats: vine.number().min(1).max(5000).optional(),
    calcium: vine.number().min(0).max(500).nullable().optional(),
    iron: vine.number().min(0).max(500).nullable().optional(),
    goalId: vine.number().optional(),
    dietId: vine.number().optional(),
  })
)

export const updateMealLogValidator = vine.compile(
    vine.object({
        date: vine.date({ formats: ['yyyy-MM-dd'] }).transform((value) => DateTime.fromJSDate(value)).optional(),
        foodName: vine.string().trim().minLength(3).optional(),
        mealType: vine.enum(mealTypes).optional(),
        portionSize: vine.string().trim().minLength(3).optional(),
        calories: vine.number().min(1).max(5000).optional(),
        proteins: vine.number().min(0).max(500).nullable().optional(),
        carbs: vine.number().min(0).max(500).nullable().optional(),
        fiber: vine.number().min(1).max(5000).optional(),
        vitaminA: vine.number().min(0).max(500).nullable().optional(),
        vitaminC: vine.number().min(0).max(500).nullable().optional(),
        fats: vine.number().min(1).max(5000).optional(),
        calcium: vine.number().min(0).max(500).nullable().optional(),
        iron: vine.number().min(0).max(500).nullable().optional(),
        goalId: vine.number().optional(),
        dietId: vine.number().optional(),
      })
)
