import vine from '@vinejs/vine'

export const createSettingValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6).optional(),
    status: vine.enum(['active', 'inactive', 'pending']).optional(),
  })
)

export const updateSettingValidator = vine.compile(
  vine.object({
    status: vine.enum(['active', 'inactive', 'pending']).optional(),
  })
)