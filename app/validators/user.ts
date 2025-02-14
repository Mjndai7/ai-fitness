// app/Validators/user_validator.ts
import vine from '@vinejs/vine'

// Reusable validation helpers
const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,14}$/
const referralSources = [
  'social media',
  'community chat/forum',
  'search engine',
  'referral',
  'other'
] as const

export const createUserValidator = vine.compile(
  vine.object({
    firstName: vine.string().trim().minLength(2).maxLength(50),
    lastName: vine.string().trim().minLength(2).maxLength(50),
    email: vine
      .string()
      .trim()
      .email()
      .unique(async (db, value) => !(await db.from('users').where('email', value).first())),
    whatsapp: vine
      .string()
      .trim()
      .regex(phoneRegex)
      .unique(async (db, value) => !(await db.from('users').where('whatsapp', value).first())),
    gender: vine.enum(['male', 'female']),
    myBuddyReferrer: vine.enum(referralSources),
    termsAccepted: vine.boolean().optional(),
    privacyPolicyAccepted: vine.boolean().optional(),
    dob: vine.date({ formats: ['yyyy-MM-dd'] }).nullable().optional(),
    userNs: vine.string().nullable().optional()
  })
)

export const updateUserValidator = vine.compile(
  vine.object({
    firstName: vine.string().trim().minLength(2).maxLength(50).optional(),
    lastName: vine.string().trim().minLength(2).maxLength(50).optional(),
    email: vine.string().trim().email().optional(),
    whatsapp: vine.string().trim().regex(phoneRegex).optional(),
    gender: vine.enum(['male', 'female']).optional(),
    myBuddyReferrer: vine.enum(referralSources).optional(),
    dob: vine.date({ formats: ['yyyy-MM-dd'] }).nullable().optional(),
    userNs: vine.string().nullable().optional()
  })
)