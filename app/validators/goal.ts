import vine from '@vinejs/vine'

/**
 * Validates the goal's creation action
 */
export const createGoalValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6).optional(),  // Required field
    goalCategory: vine.enum(['diets', 'challenges']).optional(),  // Required field
    goalDetails: vine.string().trim().escape().optional(),  // Optional field
    targetCalories: vine.number().min(0).optional(),  // Optional field
    currentCalories: vine.number().min(0).optional(),  // Optional field
    targetCaloriesBurnt: vine.number().min(0).optional(),  // Optional field
    targetRepsDistance: vine.number().min(0).optional(),  // Optional field (for exercise goals)
    timeTaken: vine.number().min(0).optional(),  // Optional field
    image: vine.object({
      url: vine.string().url().optional(),
      width: vine.number().optional(),
      height: vine.number().optional(),
      altText: vine.string().optional()
    }).optional(),  // Optional field
  })
)

/**
 * Validates the goal's update action
 */
export const updateGoalValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6).optional(),  // Optional, but can be updated if provided
    goalCategory: vine.enum(['diets', 'challenges']).optional(),  // Optional, but can be updated if provided
    goalDetails: vine.string().trim().escape().optional(),  // Optional field
    targetCalories: vine.number().min(0).optional(),  // Optional field
    currentCalories: vine.number().min(0).optional(),  // Optional field
    targetCaloriesBurnt: vine.number().min(0).optional(),  // Optional field
    targetRepsDistance: vine.number().min(0).optional(),  // Optional field (for exercise goals)
    timeTaken: vine.number().min(0).optional(),  // Optional field
    image: vine.object({
      url: vine.string().url().optional(),
      width: vine.number().optional(),
      height: vine.number().optional(),
      altText: vine.string().optional()
    }).optional(),  // Optional field
  })
)
