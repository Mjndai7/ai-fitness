export interface DailyBreakdownEntry {
  date: string;
  caloriesConsumed: number;
  caloriesBurnt: number;
}

export interface AnalyticsData {
  period: 'day' | 'week' | 'month';
  startDate: string;
  endDate: string;
  targetCaloricIntake: number;
  caloriesConsumed: number;
  caloriesBurnt: number;
  netCalories: number;
  remainingCalories: number;
  dailyBreakdown: DailyBreakdownEntry[];
}
