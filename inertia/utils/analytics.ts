/**
 * Utility functions for formatting and processing analytics data
 */

/**
 * Formats an ISO date string into a readable date format
 * @param dateStr - ISO date string to format
 * @returns Formatted date string
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString();
}

/**
 * Appends calorie unit to the value
 * @param calories - Calorie value to format
 * @returns Formatted calorie string with unit
 */
export function formatCalories(calories: number): string {
  return `${calories} kcal`;
}

/**
 * Formats a percentage value
 * @param value - Number to format as percentage
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted percentage string
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Calculates the difference between two values and returns it as a percentage
 * @param current - Current value
 * @param previous - Previous value to compare against
 * @returns Percentage change as a number
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Formats a number with thousands separators
 * @param value - Number to format
 * @returns Formatted number string
 */
export function formatNumber(value: number): string {
  return value.toLocaleString();
}

/**
 * Truncates a string to a specified length and adds ellipsis if needed
 * @param str - String to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated string
 */
export function truncateString(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return `${str.substring(0, maxLength)}...`;
}