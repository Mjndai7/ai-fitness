import vine from '@vinejs/vine'

/**
 * Validates the Challenge's creation action
 */
export const createChallengeValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)

/**
 * Validates the Challenge's update action
 */
export const updateChallengeValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)
