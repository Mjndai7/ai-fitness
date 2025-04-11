/**
 * Validates a numeric input value
 * @param value The value to validate
 * @param min Optional minimum value
 * @param max Optional maximum value
 * @returns An object with isValid flag and error message if invalid
 */
export const validateNumeric = (
  value: string | undefined,
  min?: number,
  max?: number,
): { isValid: boolean; error?: string } => {
  // If empty and optional
  if (!value) {
    return { isValid: true }
  }

  const numValue = Number(value)

  // Check if it's a valid number
  if (isNaN(numValue)) {
    return { isValid: false, error: "Please enter a valid number" }
  }

  // Check minimum value if provided
  if (min !== undefined && numValue < min) {
    return { isValid: false, error: `Value must be at least ${min}` }
  }

  // Check maximum value if provided
  if (max !== undefined && numValue > max) {
    return { isValid: false, error: `Value must be no more than ${max}` }
  }

  return { isValid: true }
}

/**
 * Validates caloric intake
 * @param value The caloric intake value
 * @returns Validation result
 */
export const validateCaloricIntake = (value: string | undefined) => {
  return validateNumeric(value, 500, 10000)
}

/**
 * Validates caloric deficit
 * @param value The caloric deficit value
 * @returns Validation result
 */
export const validateCaloricDeficit = (value: string | undefined) => {
  return validateNumeric(value, 0, 2000)
}

/**
 * Validates target repetitions
 * @param value The target reps value
 * @returns Validation result
 */
export const validateReps = (value: string | undefined) => {
  return validateNumeric(value, 1, 1000)
}

/**
 * Validates target distance in kilometers
 * @param value The target distance value
 * @returns Validation result
 */
export const validateDistance = (value: string | undefined) => {
  return validateNumeric(value, 0.1, 1000)
}

/**
 * Validates timeframe in days
 * @param value The timeframe value
 * @returns Validation result
 */
export const validateTimeframe = (value: string | undefined) => {
  return validateNumeric(value, 1, 365)
}
