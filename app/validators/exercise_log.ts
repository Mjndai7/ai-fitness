import vine from '@vinejs/vine';
import { DateTime } from 'luxon';
export const createExerciseLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['yyyy-MM-dd'] }).transform((value) => DateTime.fromJSDate(value)).optional(),
    durationMinutes: vine.number().positive().optional(),
    caloriesBurnt: vine.number().positive().optional(),
    challengeId: vine.number().optional().nullable(),
    goalId: vine.number().optional().nullable(),
    
  })
);

export const updateExerciseLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['yyyy-MM-dd'] }).transform((value) => DateTime.fromJSDate(value)).optional(),
    durationMinutes: vine.number().positive().optional(),
    caloriesBurnt: vine.number().positive().optional(),
    challengeId: vine.number().optional().nullable(),
    goalId: vine.number().optional().nullable(),
  })
);
