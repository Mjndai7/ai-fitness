import vine from '@vinejs/vine'

/**
 * Validates the goal's creation action
 */
export const createGoalValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)

/**
 * Validates the goal's update action
 */
export const updateGoalValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)
