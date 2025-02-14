import vine from '@vinejs/vine';

// Enum values
const allergyTypes = [
  'none',
  'dairy',
  'eggs',
  'nuts',
  'soy',
  'wheat',
  'shellfish',
  'gluten',
  'lactose'
] as const;

/**
 * Validates the allergy's creation action
 */
export const createAllergyValidator = vine.compile(
  vine.object({
    foodAllergiesIntolerances: vine.array(vine.enum(allergyTypes))
  })
);

/**
 * Validates the allergy's update action
 */
export const updateAllergyValidator = vine.compile(
  vine.object({
    foodAllergiesIntolerances: vine.array(vine.enum(allergyTypes)).optional()
  })
);
