import vine from '@vinejs/vine'

/**
 * Validates the diet's creation action
 */
export const createDietValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)

/**
 * Validates the diet's update action
 */
export const updateDietValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)
