import vine from '@vinejs/vine';
import { DateTime } from 'luxon';

export const createDietSchema = vine.object({
  name: vine.string().trim().minLength(6).maxLength(255),
  details: vine.string().trim().escape().optional(),
  calories: vine.number().min(1).max(5000),
  proteins: vine.number().min(0).max(500).nullable().optional(),
  carbs: vine.number().min(0).max(500).nullable().optional(),
  mealType: vine.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  day: vine.string(), // Use 'day' instead of 'meal_date'
  waterIntake: vine.number().min(1).max(20).optional(),
});

export const updateDietSchema = vine.object({
  name: vine.string().trim().minLength(6).maxLength(255).optional(),
  details: vine.string().trim().escape().optional(),
  calories: vine.number().min(1).max(5000).optional(),
  proteins: vine.number().min(0).max(500).nullable().optional(),
  carbs: vine.number().min(0).max(500).nullable().optional(),
  mealType: vine.enum(['breakfast', 'lunch', 'dinner', 'snack']).optional(),
  day: vine.string().optional(), // Use 'day' instead of 'meal_date'
  waterIntake: vine.number().min(1).max(20).optional(),
});

export const validateCreate = async (input: any) => {
  const validatedInput = await vine.validate({
    schema: createDietSchema,
    data: input,
  });
  return {
    ...validatedInput,
    day: DateTime.fromISO(validatedInput.day), // Convert 'day' to DateTime
  };
};

export const validateUpdate = async (input: any) => {
  const validatedInput = await vine.validate({
    schema: updateDietSchema,
    data: input,
  });
  return {
    ...validatedInput,
    day: validatedInput.day ? DateTime.fromISO(validatedInput.day) : null,
  };
};
