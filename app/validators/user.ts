import vine from '@vinejs/vine';

/**
 * Validates the user registration action
 */
export const registerUserValidator = vine.compile(
  vine.object({
    phone: vine.string().trim().regex(/^\d{10,20}$/), // Ensures phone is numeric and within a certain length
    firstName: vine.string().trim(),
    lastName: vine.string().trim().optional(),
    email: vine.string().trim().email(), // Ensures email is valid
    whatsapp: vine.string().trim().regex(/^\d{10,20}$/),
    gender: vine.enum(['male', 'female', 'other']),
    dob: vine.string().trim(), // Consider using vine.date() if possible
    userNs: vine.string().trim().optional(),
    primaryGoal: vine.string().trim().optional(),
    currentWeight: vine.string().trim().optional(),
    targetWeight: vine.string().trim().optional(),
    height: vine.string().trim().optional(),
    activityLevel: vine.string().trim().optional(),
    nutritionChallenge: vine.string().trim().optional(),
    dietaryPreference: vine.string().trim().optional(),
    foodAllergiesIntolerances: vine.string().trim().optional(),
    myBuddyRefer: vine.string().trim().optional(),
  })
);

/**
 * Validates the user's creation action
 */
export const createUserValidator = vine.compile(
  vine.object({
    phone: vine.string().trim().regex(/^\d{10,20}$/),
    firstName: vine.string().trim(),
    lastName: vine.string().trim().optional(),
    email: vine.string().trim().email(),
    whatsapp: vine.string().trim().regex(/^\d{10,20}$/),
    gender: vine.enum(['male', 'female', 'other']),
    dob: vine.string().trim(),
    userNs: vine.string().trim().optional(),
    primaryGoal: vine.string().trim().optional(),
    currentWeight: vine.string().trim().optional(),
    targetWeight: vine.string().trim().optional(),
    height: vine.string().trim().optional(),
    activityLevel: vine.string().trim().optional(),
    nutritionChallenge: vine.string().trim().optional(),
    dietaryPreference: vine.string().trim().optional(),
    foodAllergiesIntolerances: vine.string().trim().optional(),
    myBuddyRefer: vine.string().trim().optional(),
  })
);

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
    dob: vine.string().trim().optional(),
    userNs: vine.string().trim().optional(),
    primaryGoal: vine.string().trim().optional(),
    currentWeight: vine.string().trim().optional(),
    targetWeight: vine.string().trim().optional(),
    height: vine.string().trim().optional(),
    activityLevel: vine.string().trim().optional(),
    nutritionChallenge: vine.string().trim().optional(),
    dietaryPreference: vine.string().trim().optional(),
    foodAllergiesIntolerances: vine.string().trim().optional(),
    myBuddyRefer: vine.string().trim().optional(),
  })
);
