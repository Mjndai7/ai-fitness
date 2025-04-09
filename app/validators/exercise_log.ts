import vine from '@vinejs/vine';

export const createExerciseLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['YYYY-MM-DD'] }),
    durationMinutes: vine.number().positive(),
    caloriesBurnt: vine.number().positive(),
    challengeId: vine.number().nullable().optional(),
    goalId: vine.number().nullable().optional(),
  })
);

export const updateExerciseLogValidator = vine.compile(
  vine.object({
    date: vine.date({ formats: ['YYYY-MM-DD'] }).optional(),
    durationMinutes: vine.number().positive().optional(),
    caloriesBurnt: vine.number().positive().optional(),
    challengeId: vine.number().nullable().optional(),
    goalId: vine.number().nullable().optional(),
  })
);