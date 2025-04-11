/**
 * Types for analytics data structures
 */

/**
 * Represents the daily breakdown of calories consumed and burnt
 */
export interface DailyBreakdown {
  date: string;
  caloriesConsumed: number;
  caloriesBurnt: number;
}

/**
 * Represents the complete analytics data including daily breakdown
 */
export interface AnalyticsData {
  period: string;
  startDate: string;
  endDate: string;
  targetCalories: number;
  caloriesConsumed: number;
  caloriesBurnt: number;
  remainingCalories: number;
  dailyBreakdown: DailyBreakdown[];
}

/**
 * Represents the summary of analytics data without daily breakdown
 */
export interface AnalyticsSummaryData {
  period: string;
  startDate: string;
  endDate: string;
  targetCalories: number;
  caloriesConsumed: number;
  caloriesBurnt: number;
  remainingCalories: number;
}