import vine from '@vinejs/vine'

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'] as const;
const nutritionChallenge = [
  'weight loss',
  'muscle gain',
  'maintain weight',
  'increase fiber',
  'low sodium',
  'low sugar',
  'increase iron'
] as const;
const dietaryPreference = [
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
    details: vine.string().trim().escape().optional().nullable(),
    mealType: vine.enum(mealTypes).optional(),
    day: vine
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional()
      .nullable(),
    calories: vine.number().min(1).max(5000).optional(),
    fats: vine.number().min(1).max(5000).optional(),
    proteins: vine.number().min(0).max(500).optional().nullable(),
    carbs: vine.number().min(0).max(500).optional().nullable(),
    nutritionChallenge: vine.enum(nutritionChallenge).optional(),
    dietaryPreference: vine.enum(dietaryPreference).optional(),
    waterIntake: vine.number().min(1).max(20).optional()
  })
)

export const updateDietValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(3).optional(),
    details: vine.string().trim().escape().optional().nullable(),
    mealType: vine.enum(mealTypes).optional(),
    day: vine
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional()
      .nullable(),
    calories: vine.number().min(1).max(5000).optional(),
    fats: vine.number().min(1).max(5000).optional(),
    proteins: vine.number().min(0).max(500).optional().nullable(),
    carbs: vine.number().min(0).max(500).optional().nullable(),
    nutritionChallenge: vine.enum(nutritionChallenge).optional(), // 👈 Singular
    dietaryPreference: vine.enum(dietaryPreference).optional(),   // 👈 Singular
    waterIntake: vine.number().min(1).max(20).optional()
  })
)