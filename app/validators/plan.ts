import vine from '@vinejs/vine'

/**
 * Validates the Plan's creation action
 */
export const createPlanValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)

/**
 * Validates the Plan's update action
 */
export const updatePlanValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)
