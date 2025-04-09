import vine from '@vinejs/vine';

export const createPlanValidator = vine.compile(
  vine.object({
    type: vine.enum(['meal', 'exercise']),
    name: vine.string().trim().minLength(1).maxLength(255),
    duration: vine.number().positive(),
    profileId: vine.number().nullable().optional(),
    dietId: vine.number().nullable().optional(),
    allergyId: vine.number().nullable().optional(),
    goalId: vine.number().nullable().optional(),
    challengeId: vine.number().nullable().optional(),
    details: vine.string().trim().optional(),
    hasHealthIssues: vine.boolean().optional(),
    healthIssuesDetails: vine.string().trim().maxLength(255).optional(),
  })
);

export const updatePlanValidator = vine.compile(
  vine.object({
    type: vine.enum(['meal', 'exercise']).optional(),
    name: vine.string().trim().minLength(1).maxLength(255).optional(),
    duration: vine.number().positive().optional(),
    profileId: vine.number().nullable().optional(),
    dietId: vine.number().nullable().optional(),
    allergyId: vine.number().nullable().optional(),
    goalId: vine.number().nullable().optional(),
    challengeId: vine.number().nullable().optional(),
    details: vine.string().trim().optional(),
    hasHealthIssues: vine.boolean().optional(),
    healthIssuesDetails: vine.string().trim().maxLength(255).optional(),
  })
);