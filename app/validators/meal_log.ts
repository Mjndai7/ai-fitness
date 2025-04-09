import vine from '@vinejs/vine';

export const createMealLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['YYYY-MM-DD'] }),
    mealType: vine.enum(['breakfast', 'lunch', 'dinner', 'snack']),
    foodName: vine.string().trim().minLength(1).maxLength(255),
    portionSize: vine.string().trim().minLength(1).maxLength(255),
    calories: vine.number().positive(),
    proteins: vine.number().positive(),
    carbs: vine.number().positive(),
    fats: vine.number().positive(),
    dietId: vine.number().nullable().optional(),
    goalId: vine.number().nullable().optional(),
    fiber: vine.number().positive().nullable().optional(),
    vitaminA: vine.number().positive().nullable().optional(),
    vitaminC: vine.number().positive().nullable().optional(),
    calcium: vine.number().positive().nullable().optional(),
    iron: vine.number().positive().nullable().optional(),
  })
);

export const updateMealLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['YYYY-MM-DD'] }).optional(),
    mealType: vine.enum(['breakfast', 'lunch', 'dinner', 'snack']).optional(),
    foodName: vine.string().trim().minLength(1).maxLength(255).optional(),
    portionSize: vine.string().trim().minLength(1).maxLength(255).optional(),
    calories: vine.number().positive().optional(),
    proteins: vine.number().positive().optional(),
    carbs: vine.number().positive().optional(),
    fats: vine.number().positive().optional(),
    dietId: vine.number().nullable().optional(),
    goalId: vine.number().nullable().optional(),
    fiber: vine.number().positive().nullable().optional(),
    vitaminA: vine.number().positive().nullable().optional(),
    vitaminC: vine.number().positive().nullable().optional(),
    calcium: vine.number().positive().nullable().optional(),
    iron: vine.number().positive().nullable().optional(),
  })
);