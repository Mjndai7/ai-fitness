import vine from '@vinejs/vine'

const allergyTypes = [
  'none',
  'dairy',
  'eggs',
  'nuts',
  'soy',
  'wheat',
  'shellfish',
  'gluten',
  'lactose',
] as const;

export const createAllergyValidator = vine.compile(
  vine.object({
    foodAllergiesIntolerances: vine.enum(allergyTypes).optional(),
  })
);

export const updateAllergyValidator = vine.compile(
  vine.object({
    foodAllergiesIntolerances: vine.enum(allergyTypes).optional(),
  })
);
