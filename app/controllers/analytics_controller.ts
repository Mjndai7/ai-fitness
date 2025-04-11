import { DateTime } from 'luxon';
import Diet from '#models/diet';
import Goal from '#models/goal';
import Challenge from '#models/challenge';
import type { HttpContext } from '@adonisjs/core/http';

interface SumResult {
  total: number | null;
}

export default class AnalyticsController {
  async analytics({ request, inertia }: HttpContext) {
    const userId = request.input('user_id');
    const period = request.input('period', 'day'); // Default to daily
    const startDateInput = request.input('date', new Date().toISOString().split('T')[0]);
    const startDate = DateTime.fromISO(startDateInput);

<<<<<<< HEAD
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
=======
      // Validate period
      const validPeriods = ['day', 'week', 'month'] as const;
      type Period = typeof validPeriods[number];
      const period = (request.input('period', 'day') as string).toLowerCase();
      if (!validPeriods.includes(period as Period)) {
        return inertia.render('analytics', {
          errors: { message: 'Invalid period. Must be "day", "week", or "month"' },
        });
      }

      // Parse and validate date
      const startDateInput = request.input('date', new Date().toISOString().split('T')[0]);
      const startDate = DateTime.fromISO(startDateInput);
      if (!startDate.isValid) {
        return inertia.render('analytics', {
          errors: { message: 'Invalid date format. Use YYYY-MM-DD' },
        });
      }

      // Calculate end date based on period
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

      // Fetch diet activities through many-to-many relationship
      const dietActivities = await Diet.query()
        .join('user_diets', 'diets.id', 'user_diets.diet_id')
        .where('user_diets.user_id', user.id)
        .whereNotNull('diets.day')
        .whereRaw('diets.day >= ?', [startDateString])
        .whereRaw('diets.day <= ?', [endDateString]);

      const caloriesConsumed = dietActivities.reduce((total, diet) => total + (diet.calories || 0), 0);

      // Fetch challenge activities through many-to-many relationship
      const challengeActivities = await Challenge.query()
        .join('user_challenges', 'challenges.id', 'user_challenges.challenge_id')
        .where('user_challenges.user_id', user.id)
        .whereNotNull('challenges.scheduled_day')
        .whereRaw('challenges.scheduled_day >= ?', [startDateString])
        .whereRaw('challenges.scheduled_day <= ?', [endDateString]);

      const caloriesBurnt = challengeActivities.reduce((total, challenge) => {
        const durationInMinutes = this.convertTimeToMinutes(challenge.duration);
        const caloriesPerMinute = this.getCaloriesPerMinute(challenge.preferredExercise);
        return total + (durationInMinutes * caloriesPerMinute);
      }, 0);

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

      let targetCaloricIntake = 0;
      let remainingCalories = 0;
      if (goals.length > 0) {
        const activeGoal = goals[0];
        targetCaloricIntake = activeGoal.targetCaloricIntake || 0;
        remainingCalories = targetCaloricIntake - (caloriesConsumed - caloriesBurnt);
      }

      // Pagination for daily breakdown
      const page = Math.max(1, request.input('page', 1));
      const perPage = Math.max(1, request.input('perPage', 7));
      const dailyBreakdown = await this.getDailyBreakdown(user, startDate, endDate, page, perPage);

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

      return inertia.render('analytics', {
        analytics,
      });
    } catch (error) {
      console.error('Error fetching analytics:', error);
      return inertia.render('analytics', {
        errors: { message: 'Failed to fetch analytics', detail: error.message },
      }).flash('error', 'Failed to fetch analytics');
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3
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
      });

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
      dailyBreakdown: await this.getDailyBreakdown(userId, startDate, endDate),
    };

    return inertia.render('analytics/dashboard', { analytics });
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

  private async getDailyBreakdown(userId: number, startDate: DateTime, endDate: DateTime) {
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

    return dailyBreakdown;
  }
}
