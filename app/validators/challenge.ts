import vine from '@vinejs/vine';

// Enum values for preferredExercise
const preferredExerciseTypes = ['cardio', 'strength training', 'flexibility', 'balance'] as const;

/**
 * Validates the challenge's creation action
 */
export const createChallengeValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6).optional(),
    details: vine.string().trim().escape().nullable().optional(),
    preferredExercise: vine.enum(preferredExerciseTypes),
    bodyPart: vine.string().trim().nullable().optional(),
    duration: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable().optional(),
    scheduledDay: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
    scheduledTime: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable().optional(),
  })
);

/**
 * Validates the challenge's update action
 */
export const updateChallengeValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6).optional(),
    details: vine.string().trim().escape().nullable().optional(),
    preferredExercise: vine.enum(preferredExerciseTypes).optional(),
    bodyPart: vine.string().trim().nullable().optional(),
    duration: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable().optional(),
    scheduledDay: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
    scheduledTime: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable().optional(),
  })
);
