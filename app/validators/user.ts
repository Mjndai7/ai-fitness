import vine from '@vinejs/vine'

/**
 * Validates the user registration action
 */
export const registerUserValidator = vine.compile(
  //{"name": "", "Email_Address": "", "phone": "", "user_ns": "", "primary_goal": "", "gender": "", "Age": "", "Current_Weight": "", "target_weight": "", "height": "", "activity_level": "", "nutrition_challenge": "", "dietary_preference": "", "food_allergies_Intolerances": "", "MyBuddy_Refer": ""}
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
