// start of validators/exercise_log.ts
import vine from '@vinejs/vine';
import { DateTime } from 'luxon';


export const createExerciseLogValidator = vine.compile(
  vine.object({
    date: vine
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .transform((value) => DateTime.fromISO(value)),
    durationMinutes: vine.number().positive().optional(),
    caloriesBurnt: vine.number().positive().optional(),
    challengeId: vine.number().optional().nullable(),
    goalId: vine.number().optional().nullable(),
  })
);

export const updateExerciseLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['yyyy-MM-dd'] }).optional(),
    durationMinutes: vine.number().positive().optional(),
    caloriesBurnt: vine.number().positive().optional(),
    challengeId: vine.number().optional().nullable(),
    goalId: vine.number().optional().nullable(),
  })
);
