import vine from '@vinejs/vine'

/**
 * Validates the setting's creation action
 */
export const createSettingValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)

/**
 * Validates the setting's update action
 */
export const updateSettingValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape(),
  })
)
