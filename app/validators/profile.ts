import vine from '@vinejs/vine';

// Enum values for activityLevel, hasEquipment, and doesExercise
const activityLevels = ['sedentary', 'light', 'moderate', 'active', 'very active'] as const;
const yesNoOptions = ['yes', 'no'] as const;

/**
 * Validates the profile's creation action
 */
export const createProfileValidator = vine.compile(
  vine.object({
    userId: vine.number().optional(),
    currentWeight: vine.number().min(0).optional(),
    targetWeight: vine.number().min(0).optional(),
    age: vine.number().min(0).nullable(),
    activityLevel: vine.enum(activityLevels).nullable().optional(),
    hasEquipment: vine.enum(yesNoOptions).nullable(),
    doesExercise: vine.enum(yesNoOptions).nullable(),
    restrictions: vine.string().trim().escape().nullable(),
    notes: vine.string().trim().escape().nullable(),
  })
);

/**
 * Validates the profile's update action
 */
export const updateProfileValidator = vine.compile(
  vine.object({
    userId: vine.number().optional(),
    currentWeight: vine.number().min(0).optional(),
    targetWeight: vine.number().min(0).optional(),
    age: vine.number().min(0).nullable().optional(),
    activityLevel: vine.enum(activityLevels).nullable().optional(),
    hasEquipment: vine.enum(yesNoOptions).nullable().optional(),
    doesExercise: vine.enum(yesNoOptions).nullable().optional(),
    restrictions: vine.string().trim().escape().nullable().optional(),
    notes: vine.string().trim().escape().nullable().optional(),
  })
);
