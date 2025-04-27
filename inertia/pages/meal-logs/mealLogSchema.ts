import { z } from 'zod';

export const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'] as const;

export const mealLogSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  foodName: z.string().min(3, 'Food name must be at least 3 characters'),
  mealType: z.enum(mealTypes, { required_error: 'Meal type is required' }),
  portionSize: z.coerce.string().min(1, 'Portion size is required'),
  calories: z.coerce.number().min(1).max(5000),
  proteins: z.coerce.number().min(0).max(500).nullable(),
  carbs: z.coerce.number().min(0).max(500).nullable(),
  fats: z.coerce.number().min(1).max(5000),
  fiber: z.coerce.number().min(1).max(5000),
  vitaminA: z.coerce.number().min(0).max(500).nullable(),
  vitaminC: z.coerce.number().min(0).max(500).nullable(),
  calcium: z.coerce.number().min(0).max(500).nullable(),
  iron: z.coerce.number().min(0).max(500).nullable(),
  mealId: z.coerce.number().optional(),
  dietId: z.coerce.number().optional(),
  goalId: z.coerce.number().optional(),
});

export type MealLogFormData = z.infer<typeof mealLogSchema>;