import { DateTime } from 'luxon';
import Diet from '#models/diet';
import Goal from '#models/goal';
import Challenge from '#models/challenge';
import type { HttpContext } from '@adonisjs/core/http';

interface SumResult {
  total: number | null;
}

export default class AnalyticsController {
  async analytics({ request, inertia, auth  }: HttpContext) {
    try {
      const userId = auth.user?.id;
        if (!userId) {
          return inertia.render('analytics/dashboard', {
            errors: { message: 'Authentication required' },
          });
      }

      const validPeriods = ['day', 'week', 'month'] as const;
      type Period = typeof validPeriods[number];

      const period = (request.input('period', 'day') as string).toLowerCase();
      if (!validPeriods.includes(period as Period)) {
        return inertia.render('analytics/dashboard', {
          errors: { message: 'Invalid period. Must be "day", "week", or "month"' },
        });
      }

      const startDateInput = request.input('date', new Date().toISOString().split('T')[0]);
      const startDate = DateTime.fromISO(startDateInput);
      if (!startDate.isValid) {
        return inertia.render('analytics/dashboard', {
          errors: { message: 'Invalid date format. Use YYYY-MM-DD' },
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

      const dietActivities = await Diet.query()
        .whereHas('users', (builder) => {
          builder.where('user_id', userId);
        })
        .andWhere('day', '>=', startDateString)
        .andWhere('day', '<=', endDateString);

      const caloriesConsumed = dietActivities.reduce((total, diet) => total + (diet.calories ?? 0), 0);

      const challengeActivities = await Challenge.query()
        .whereHas('users', (builder) => {
          builder.where('user_id', userId);
        })
        .andWhere('scheduled_day', '>=', startDateString)
        .andWhere('scheduled_day', '<=', endDateString);

      const caloriesBurnt = challengeActivities.reduce((total, challenge) => {
        const durationInMinutes = this.convertTimeToMinutes(challenge.duration);
        const caloriesPerMinute = this.getCaloriesPerMinute(challenge.preferredExercise);
        return total + (durationInMinutes * caloriesPerMinute);
      }, 0);

      const goals = await Goal.query()
        .whereHas('users', (builder) => {
          builder.where('user_id', userId);
        })
        .where(q => {
          q.whereNull('goals.timeframe_days')
            .orWhereRaw("goals.created_at + INTERVAL '1 DAY' * goals.timeframe_days >= ?", [startDateString]);
        })
        .andWhere('goals.created_at', '<=', endDateString)
        .orderBy('goals.created_at', 'desc');

      let targetCaloricIntake = 0;
      let remainingCalories = 0;
      if (goals.length > 0) {
        const activeGoal = goals[0];
        targetCaloricIntake = activeGoal.targetCaloricIntake || 0;
        remainingCalories = targetCaloricIntake - (caloriesConsumed - caloriesBurnt);
      }

      const page = Math.max(1, request.input('page', 1));
      const perPage = Math.max(1, request.input('perPage', 7));
      const dailyBreakdown = await this.getDailyBreakdown(userId, startDate, endDate, page, perPage);

      const analytics = {
        period,
        startDate: startDateString,
        endDate: endDateString,
        targetCaloricIntake,
        caloriesConsumed,
        caloriesBurnt,
        netCalories: caloriesConsumed - caloriesBurnt,
        remainingCalories,
        dailyBreakdown,
      };

  return inertia.render('analytics/dashboard', {
  analytics,
});
} catch (error) {
  console.error('Error fetching analytics:', error);
  return inertia.render('analytics/dashboard', {
    errors: {
      message: 'Failed to fetch analytics',
      detail: error.message,
      flash: 'Failed to fetch analytics', // You can access this in your frontend
    },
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

  private async getDailyBreakdown(userId: number, startDate: DateTime, endDate: DateTime, page = 1, perPage = 7) {
    const dailyBreakdown = [];
    let currentDate = startDate;

    while (currentDate <= endDate) {
      const currentDateString = currentDate.toISODate()!;

      const dailyCaloriesConsumedResult = await Diet.query()
        .whereHas('users', (builder) => {
          builder.where('user_id', userId);
        })
        .andWhere('day', currentDateString)
        .sum('calories as total');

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

    return dailyBreakdown.slice((page - 1) * perPage, page * perPage);
  }
}
