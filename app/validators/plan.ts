import vine from '@vinejs/vine';

/**
 * Validates the Plan's creation action
 */
export const createPlanValidator = vine.compile(
  vine.object({
    type: vine.enum(['meal', 'exercise']),
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape().optional(),
    duration: vine.number(),
    hasHealthIssues: vine.boolean().optional(),
    healthIssuesDetails: vine.string().trim().escape().optional(),
    dietId: vine.number().optional(),
    allergyId: vine.number().optional(),
    goalId: vine.number().optional(),
    challengeId: vine.number().optional(),
    mealLogId: vine.number().optional(),
    exerciseLogId: vine.number().optional()


  })
);

/**
 * Validates the Plan's update action
 */
export const updatePlanValidator = vine.compile(
  vine.object({
    type: vine.enum(['meal', 'exercise']),
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape().optional(),
    duration: vine.number(),
    hasHealthIssues: vine.boolean().optional(),
    healthIssuesDetails: vine.string().trim().escape().optional(),
    dietId: vine.number().optional(),
    allergyId: vine.number().optional(),
    goalId: vine.number().optional(),
    challengeId: vine.number().optional(),
    mealLogId: vine.number().optional(),
    exerciseLogId: vine.number().optional()
  })
);
