import vine from '@vinejs/vine';

// Create Activity Validator (for POST requests)
export const createActivityValidator = vine.compile(
  vine.object({
    userId: vine.number().positive(), // Required, must be a positive integer
    category: vine.enum(['food', 'workout']), // Required, must be 'food' or 'workout'
    dietId: vine.number().positive().nullable().optional(), // Optional, positive integer or null
    challengeId: vine.number().positive().nullable().optional(), // Optional, positive integer or null
    details: vine.string().trim().minLength(1), // Required, non-empty string
    meta: vine.object({}).nullable().optional(), // Optional, JSON object or null
  })
);

// Update Activity Validator (for PUT/PATCH requests)
export const updateActivityValidator = vine.compile(
  vine.object({
    userId: vine.number().positive().optional(), // Optional for updates
    category: vine.enum(['food', 'workout']).optional(), // Optional for updates
    dietId: vine.number().positive().nullable().optional(), // Optional, positive integer or null
    challengeId: vine.number().positive().nullable().optional(), // Optional, positive integer or null
    details: vine.string().trim().minLength(1).optional(), // Optional, non-empty string if provided
    meta: vine.object({}).nullable().optional(), // Optional, JSON object or null
  })
);