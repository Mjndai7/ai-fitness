import vine from '@vinejs/vine';

export const createChallengeValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape().nullable(),
    exerciseType: vine.string().trim().minLength(3),
    bodyPart: vine.string().trim().nullable(),
    duration: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable(),
    scheduledDay: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
    scheduledTime: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable(),
  })
);

export const updateChallengeValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(6),
    details: vine.string().trim().escape().nullable(),
    exerciseType: vine.string().trim().minLength(3),
    bodyPart: vine.string().trim().nullable(),
    duration: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable(),
    scheduledDay: vine.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
    scheduledTime: vine.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).nullable(),
  })
);
