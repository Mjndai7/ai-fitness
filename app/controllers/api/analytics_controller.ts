import { DateTime } from 'luxon';
import type { HttpContext } from '@adonisjs/core/http';
import User from '#models/user';

interface SumResult {
  total: number | null;
}

export default class AnalyticsController {
  public async analytics({ auth, request, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const period = request.input('period', 'day');
      const startDateInput = request.input('date', new Date().toISOString().split('T')[0]);
      const startDate = DateTime.fromISO(startDateInput);
      if (!startDate.isValid) {
        return response.status(400).json({
          status: 'error',
          message: 'Invalid date format. Use YYYY-MM-DD',
        });
      }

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

      const dietActivities = await user
        .related('diets')
        .query()
        .where('day', '>=', startDateString)
        .andWhere('day', '<=', endDateString);

      const caloriesConsumed = dietActivities.reduce((total, diet) => total + (diet.calories || 0), 0);

      const challengeActivities = await user
        .related('challenges')
        .query()
        .where('scheduled_day', '>=', startDateString)
        .andWhere('scheduled_day', '<=', endDateString);

      const caloriesBurnt = challengeActivities.reduce((total, challenge) => {
        const durationInMinutes = this.convertTimeToMinutes(challenge.duration);
        const caloriesPerMinute = this.getCaloriesPerMinute(challenge.preferredExercise);
        return total + (durationInMinutes * caloriesPerMinute);
      }, 0);

<<<<<<< HEAD
      const goals = await user.related('goals').query();
=======
      // Fetch active goal through many-to-many relationship (PostgreSQL-compatible)
      const goals = await Goal.query()
        .join('user_goals', 'goals.id', 'user_goals.goal_id')
        .where('user_goals.user_id', user.id)
        .where(q => {
          q.whereNull('goals.timeframe_days')
            .orWhereRaw("goals.created_at + INTERVAL '1 DAY' * goals.timeframe_days >= ?", [startDateString]);
        })
        .andWhere('goals.created_at', '<=', endDateString)
        .orderBy('goals.created_at', 'desc');
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3

      let targetCalories = 0;
      let remainingCalories = 0;
      if (goals.length > 0) {
        targetCalories = goals[0].targetCaloricIntake || 0;
        remainingCalories = targetCalories - (caloriesConsumed - caloriesBurnt);
      }

      const analytics = {
        period,
        startDate: startDateString,
        endDate: endDateString,
        targetCalories,
        caloriesConsumed,
        caloriesBurnt,
        remainingCalories,
        dailyBreakdown: await this.getDailyBreakdown(user, startDate, endDate),
      };

      return response.json({
        status: 'success',
        data: analytics,
        message: 'Analytics retrieved successfully',
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch analytics',
        error: error.message,
      });
    }
  }

  private convertTimeToMinutes(time: string | null): number {
    if (!time) return 0;
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private getCaloriesPerMinute(exerciseType: string | null | undefined): number {
    switch (exerciseType) {
      case 'cardio':
        return 10;
      case 'strength training':
        return 8;
      case 'flexibility':
        return 5;
      case 'balance':
        return 4;
      default:
        return 0;
    }
  }

  private async getDailyBreakdown(user: User, startDate: DateTime, endDate: DateTime) {
    const dailyBreakdown = [];
    let currentDate = startDate;

    while (currentDate <= endDate) {
      const currentDateString = currentDate.toISODate()!;

      const dailyCaloriesConsumedResult = await user
        .related('diets')
        .query()
        .where('day', currentDateString)
        .sum('calories as total');

      const dailyCaloriesConsumed = (dailyCaloriesConsumedResult[0] as unknown as SumResult).total || 0;

      const challengeActivities = await user
        .related('challenges')
        .query()
        .where('scheduled_day', currentDateString);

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
