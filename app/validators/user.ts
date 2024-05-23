import vine from '@vinejs/vine'

/**
 * Validates the user's creation action
 */
export const createUserValidator = vine.compile(
  vine.object({
    phone: vine.string().trim(),
    firstName: vine.string().trim(),
    lastName: vine.string().trim().optional(),
    email: vine.string().trim(),
    whatsapp: vine.string().trim(),
    gender: vine.enum(['male', 'female', 'other']),
    dob: vine.string().trim(),
  })
)

/**
 * Validates the user's update action
 */
export const updateUserValidator = vine.compile(
  vine.object({
    phone: vine.string().trim(),
    firstName: vine.string().trim(),
    lastName: vine.string().trim().optional(),
    email: vine.string().trim(),
    whatsapp: vine.string().trim(),
    gender: vine.enum(['male', 'female', 'other']),
  })
)
