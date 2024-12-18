import vine from '@vinejs/vine'

/**
 * Validates the user registration action
 */
export const registerUserValidator = vine.compile(
  vine.object({
    phone: vine.string().trim().regex(/^\d{10,20}$/), // Ensures phone is numeric and within a certain length
    firstName: vine.string().trim(),
    lastName: vine.string().trim().optional(),
    email: vine.string().trim().email(), // Ensures email is valid
    whatsapp: vine.string().trim().regex(/^\d{10,20}$/).optional(),
    gender: vine.enum(['male', 'female', 'other']),
    dob: vine.string().trim(), // Consider using vine.date() if possible
  })
)

/**
 * Validates the user's creation action
 */
export const createUserValidator = vine.compile(
  vine.object({
    phone: vine.string().trim().regex(/^\d{10,20}$/),
    firstName: vine.string().trim(),
    lastName: vine.string().trim().optional(),
    email: vine.string().trim().email(),
    whatsapp: vine.string().trim().regex(/^\d{10,20}$/).optional(),
    gender: vine.enum(['male', 'female', 'other']),
    dob: vine.string().trim(),
  })
)

/**
 * Validates the user's update action
 */
export const updateUserValidator = vine.compile(
  vine.object({
    phone: vine.string().trim().regex(/^\d{10,20}$/).optional(), // Allow optional for updates
    firstName: vine.string().trim().optional(),
    lastName: vine.string().trim().optional(),
    email: vine.string().trim().email().optional(), // Allow optional for updates
    whatsapp: vine.string().trim().regex(/^\d{10,20}$/).optional(),
    gender: vine.enum(['male', 'female', 'other']).optional(),
  })
)
