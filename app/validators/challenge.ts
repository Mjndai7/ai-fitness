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
    duration: vine.string()
      .regex(/^([0-9]{1,2}):([0-5][0-9])$/) // e.g., 1:30 (1 hour 30 minutes) or 0:45 (45 minutes)
      .nullable()
      .optional(),
    scheduledDay: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
    scheduledTime: vine.string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d)$/) // Scheduled Time still expects HH:mm (without seconds now for simplicity)
      .nullable()
      .optional(),
  })
);

/**
 * Validates the challenge's update action
 */
export const updateChallengeValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6).optional(),
    details: vine.string().trim().escape().nullable().optional(),
    preferredExercise: vine.enum(preferredExerciseTypes),
    bodyPart: vine.string().trim().nullable().optional(),
    duration: vine.string()
      .regex(/^([0-9]{1,2}):([0-5][0-9])$/) // e.g., 1:30 (1 hour 30 minutes) or 0:45 (45 minutes)
      .nullable()
      .optional(),
    scheduledDay: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
    scheduledTime: vine.string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d)$/) // Scheduled Time still expects HH:mm (without seconds now for simplicity)
      .nullable()
      .optional(),
  })
);
