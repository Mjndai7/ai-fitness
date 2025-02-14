import vine from '@vinejs/vine';

// Enum values for category and primaryFocus
const goalCategories = ['diet', 'challenge'] as const;
const primaryFocusOptions = ['lose weight', 'build muscle', 'keep fit'] as const;

/**
 * Validates the goal's creation action
 */
export const createGoalValidator = vine.compile(
  vine.object({
    category: vine.enum(goalCategories).optional(),
    dietId: vine.number().nullable().optional(),
    challengeId: vine.number().nullable().optional(),
    primaryFocus: vine.enum(primaryFocusOptions),
    targetCaloricIntake: vine.number().min(0).nullable().optional(),
    targetCaloricDeficit: vine.number().min(0).nullable().optional(),
    targetReps: vine.number().min(0).nullable().optional(),
    targetDistanceKm: vine.number().min(0).nullable().optional(),
    timeframeDays: vine.number().min(0).nullable().optional(),
  })
);

/**
 * Validates the goal's update action
 */
export const updateGoalValidator = vine.compile(
  vine.object({
    category: vine.enum(goalCategories).optional(),
    dietId: vine.number().nullable().optional(),
    challengeId: vine.number().nullable().optional(),
    primaryFocus: vine.enum(primaryFocusOptions).optional(),
    targetCaloricIntake: vine.number().min(0).nullable().optional(),
    targetCaloricDeficit: vine.number().min(0).nullable().optional(),
    targetReps: vine.number().min(0).nullable().optional(),
    targetDistanceKm: vine.number().min(0).nullable().optional(),
    timeframeDays: vine.number().min(0).nullable().optional(),
  })
);
