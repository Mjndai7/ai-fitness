import vine from '@vinejs/vine'

/**
 * Validates the allergy's creation action
 */
export const createAllergyValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)

/**
 * Validates the allergy's update action
 */
export const updateAllergyValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)
