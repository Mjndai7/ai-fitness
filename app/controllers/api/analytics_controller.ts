import { DateTime } from 'luxon';
import Diet from '#models/diet';
import Goal from '#models/goal';
import Challenge from '#models/challenge';
import { HttpContext } from '@adonisjs/core/http';

// Define an interface for the sum result
interface SumResult {
  total: number | null;
}

export default class AnalyticsController {
  async analytics({ request, response }: HttpContext) {
    const userId = request.input('user_id');
    const period = request.input('period', 'day'); // Default to daily
    const startDateInput = request.input('date', new Date().toISOString().split('T')[0]);
    const startDate = DateTime.fromISO(startDateInput);

    let endDate: DateTime;
    switch (period) {
      case 'week':
        endDate = startDate.endOf('week');
        break;
      case 'month':
        endDate = startDate.endOf('month');
        break;
      default:
        endDate = startDate;
    }

    const startDateString = startDate.toISODate()!;
    const endDateString = endDate.toISODate()!;

    // Fetch diet activities for the period
    const dietActivities = await Diet.query()
      .whereHas('users', (builder) => {
        builder.where('user_id', userId);
      })
      .andWhere('day', '>=', startDateString)
      .andWhere('day', '<=', endDateString);

    // Calculate total calories consumed
    const caloriesConsumed = dietActivities.reduce((total, diet) => total + diet.calories, 0);

    // Fetch challenge activities for the period
    const challengeActivities = await Challenge.query()
      .whereHas('users', (builder) => {
        builder.where('user_id', userId);
      })
      .andWhere('scheduled_day', '>=', startDateString)
      .andWhere('scheduled_day', '<=', endDateString);

    // Calculate calories burnt from challenges
    const caloriesBurnt = challengeActivities.reduce((total, challenge) => {
      const durationInMinutes = this.convertTimeToMinutes(challenge.duration);
      const caloriesPerMinute = this.getCaloriesPerMinute(challenge.preferredExercise);
      return total + (durationInMinutes * caloriesPerMinute);
    }, 0);

    // Fetch user's goals
    const goals = await Goal.query()
      .whereHas('users', (builder) => {
        builder.where('user_id', userId);
      });

    // Calculate target calories and remaining calories
    let targetCalories = 0;
    let remainingCalories = 0;

    if (goals.length > 0) {
      targetCalories = goals[0].targetCaloricIntake || 0;
      remainingCalories = targetCalories - (caloriesConsumed - caloriesBurnt);
    }

    // Prepare analytics data for graphing
    const analytics = {
      period,
      startDate: startDateString,
      endDate: endDateString,
      targetCalories,
      caloriesConsumed,
      caloriesBurnt,
      remainingCalories,
      dailyBreakdown: await this.getDailyBreakdown(userId, startDate, endDate),
    };

    return response.json({ analytics });
  }

  private convertTimeToMinutes(time: string | null): number {
    if (!time) return 0; // Handle null duration
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private getCaloriesPerMinute(exerciseType: string): number {
    switch (exerciseType) {
      case 'cardio':
        return 10; // Example value
      case 'strength training':
        return 8; // Example value
      case 'flexibility':
        return 5; // Example value
      case 'balance':
        return 4; // Example value
      default:
        return 0;
    }
  }

  private async getDailyBreakdown(userId: number, startDate: DateTime, endDate: DateTime) {
    const dailyBreakdown = [];
    let currentDate = startDate;

    while (currentDate <= endDate) {
      const currentDateString = currentDate.toISODate()!;

      // Perform the sum query and specify an alias for the result
      const dailyCaloriesConsumedResult = await Diet.query()
        .whereHas('users', (builder) => {
          builder.where('user_id', userId);
        })
        .andWhere('day', currentDateString)
        .sum('calories as total');

      // Correctly assert the type of the result
      const dailyCaloriesConsumed = (dailyCaloriesConsumedResult[0] as unknown as SumResult).total || 0;

      const challengeActivities = await Challenge.query()
        .whereHas('users', (builder) => {
          builder.where('user_id', userId);
        })
        .andWhere('scheduled_day', currentDateString);

      const dailyCaloriesBurnt = challengeActivities.reduce((total, challenge) => {
        const durationInMinutes = this.convertTimeToMinutes(challenge.duration);
        const caloriesPerMinute = this.getCaloriesPerMinute(challenge.preferredExercise);
        return total + (durationInMinutes * caloriesPerMinute);
      }, 0);

      dailyBreakdown.push({
        date: currentDateString,
        caloriesConsumed: dailyCaloriesConsumed,
        caloriesBurnt: dailyCaloriesBurnt || 0,
      });

      currentDate = currentDate.plus({ days: 1 });
    }

    return dailyBreakdown;
  }
}
