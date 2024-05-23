import vine from '@vinejs/vine'

/**
 * Validates the profile's creation action
 */
export const createProfileValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)

/**
 * Validates the profile's update action
 */
export const updateProfileValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)
