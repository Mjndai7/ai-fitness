import type { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import Plan from '#models/plan';
import User from '#models/user';
import { createPlanValidator, updatePlanValidator } from '#validators/plan';

export default class PlansInertiaController {
  public async index({ request, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const { page = 1, perPage = 10 } = request.qs();
      const plans = await user
        .related('plans')
        .query()
        .preload('profile')
        .preload('diet')
        .preload('allergy')
        .preload('goal')
        .preload('challenge')
        .paginate(page, perPage);

      return inertia.render('plans/index', { plans });
    } catch (error) {
      console.error('Error fetching plans:', error);
      return inertia.render('plans/index', { errors: { message: 'Failed to fetch plans', detail: error.message } });
    }
  }

  public async show({ params, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const plan = await user
        .related('plans')
        .query()
        .where('id', params.id)
        .preload('profile')
        .preload('diet')
        .preload('allergy')
        .preload('goal')
        .preload('challenge')
        .firstOrFail();

      return inertia.render('plans/show', { plan });
    } catch (error) {
      console.error('Error fetching plan:', error);
      return inertia.render('plans/show', { errors: { message: 'Plan not found', detail: error.message } });
    }
  }

  public async create({ inertia }: HttpContext) {
    return inertia.render('plans/create');
  }

  public async store({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const data = await request.validateUsing(createPlanValidator);
      await user.load('profile');
      await user.related('plans').create({
        ...data,
        profileId: data.profileId || user.profile?.id || null,
      });

      return response.redirect().toRoute('plans.index');
    } catch (error) {
      console.error('Error creating plan:', error);
      return response.redirect().back().withErrors({ message: 'Failed to create plan', detail: error.message });
    }
  }

  public async edit({ params, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const plan = await user
        .related('plans')
        .query()
        .where('id', params.id)
        .firstOrFail();

      return inertia.render('plans/edit', { plan });
    } catch (error) {
      console.error('Error fetching plan for edit:', error);
      return inertia.render('plans/edit', { errors: { message: 'Plan not found', detail: error.message } });
    }
  }

  public async update({ request, params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const data = await request.validateUsing(updatePlanValidator);
      const plan = await user
        .related('plans')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await plan.merge(data).save();
      return response.redirect().toRoute('plans.index');
    } catch (error) {
      console.error('Error updating plan:', error);
      return response.redirect().back().withErrors({ message: 'Failed to update plan', detail: error.message });
    }
  }

  public async destroy({ params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const plan = await user
        .related('plans')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await plan.delete();
      return response.redirect().toRoute('plans.index');
    } catch (error) {
      console.error('Error deleting plan:', error);
      return response.redirect().back().withErrors({ message: 'Plan not found', detail: error.message });
    }
  }

  public async analyzeMealLogsAgainstPlan({ request, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const dateInput = request.input('date', new Date().toISOString().split('T')[0]);
      const date = DateTime.fromISO(dateInput);
      if (!date.isValid) {
        return inertia.render('plans/analyze_meal_logs', { errors: { message: 'Invalid date format. Use YYYY-MM-DD' } });
      }

      const plans = await user
        .related('plans')
        .query()
        .where('type', 'meal')
        .preload('diet')
        .preload('goal')
        .orderBy('created_at', 'desc')
        .limit(1);

      if (!plans.length) {
        return inertia.render('plans/analyze_meal_logs', { errors: { message: 'No meal plan found for user' } });
      }

      const goalId = plans[0].goalId;
      const mealLogsQuery = user
        .related('mealLogs')
        .query()
        .where('date', date.toISODate()!)
        .preload('diet')
        .preload('goal');
      if (goalId) {
        mealLogsQuery.where('goal_id', goalId);
      }
      const mealLogs = await mealLogsQuery;

      const totalCalories = mealLogs.reduce((sum, log) => sum + log.calories, 0);
      const totalProteins = mealLogs.reduce((sum, log) => sum + log.proteins, 0);
      const totalCarbs = mealLogs.reduce((sum, log) => sum + log.carbs, 0);
      const totalFats = mealLogs.reduce((sum, log) => sum + log.fats, 0);

      const targetCalories = plans[0].goal?.targetCaloricIntake || 0;
      const targetProteins = plans[0].diet?.proteins || 0;
      const targetCarbs = plans[0].diet?.carbs || 0;
      const targetFats = plans[0].diet?.fats || 0;

      const progress = {
        calories: targetCalories ? (totalCalories / targetCalories) * 100 : 0,
        proteins: targetProteins ? (totalProteins / targetProteins) * 100 : 0,
        carbs: targetCarbs ? (totalCarbs / targetCarbs) * 100 : 0,
        fats: targetFats ? (totalFats / targetFats) * 100 : 0,
      };

      const recommendations = [
        `Your calorie intake is ${totalCalories} out of ${targetCalories} calories.`,
        totalProteins > targetProteins ? 'You’ve exceeded your protein goal.' : 'Increase protein intake to meet your goal.',
        totalCarbs > targetCarbs ? 'You’ve exceeded your carb goal.' : 'Increase carb intake to meet your goal.',
        totalFats > targetFats ? 'You’ve exceeded your fat goal.' : 'Increase fat intake to meet your goal.',
      ];

      return inertia.render('plans/analyze_meal_logs', {
        plan: plans[0],
        mealLogs,
        totalCalories,
        totalProteins,
        totalCarbs,
        totalFats,
        targetCalories,
        targetProteins,
        targetCarbs,
        targetFats,
        progress,
        recommendations,
      });
    } catch (error) {
      console.error('Error analyzing meal logs against plan:', error);
      return inertia.render('plans/analyze_meal_logs', { errors: { message: 'Failed to analyze meal logs', detail: error.message } }).flash('error', 'Failed to analyze meal logs');
    }
  }

  public async analyzeExerciseLogsAgainstPlan({ request, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const dateInput = request.input('date', new Date().toISOString().split('T')[0]);
      const date = DateTime.fromISO(dateInput);
      if (!date.isValid) {
        return inertia.render('plans/analyze_exercise_logs', { errors: { message: 'Invalid date format. Use YYYY-MM-DD' } });
      }

      const plans = await user
        .related('plans')
        .query()
        .where('type', 'exercise')
        .preload('goal')
        .orderBy('created_at', 'desc')
        .limit(1);

      if (!plans.length) {
        return inertia.render('plans/analyze_exercise_logs', { errors: { message: 'No exercise plan found for user' } });
      }

      const goalId = plans[0].goalId;
      const exerciseLogsQuery = user
        .related('exerciseLogs')
        .query()
        .where('date', date.toISODate()!)
        .preload('challenge')
        .preload('goal');
      if (goalId) {
        exerciseLogsQuery.where('goal_id', goalId);
      }
      const exerciseLogs = await exerciseLogsQuery;

      const totalCaloriesBurnt = exerciseLogs.reduce((sum, log) => sum + log.caloriesBurnt, 0);
      const totalDuration = exerciseLogs.reduce((sum, log) => sum + log.durationMinutes, 0);

      const targetCaloriesBurnt = plans[0].goal?.targetCaloricDeficit || 0;

      const progress = {
        caloriesBurnt: targetCaloriesBurnt ? (totalCaloriesBurnt / targetCaloriesBurnt) * 100 : 0,
      };

      const recommendations = [
        `You’ve burnt ${totalCaloriesBurnt} calories today. Your target is ${targetCaloriesBurnt} calories.`,
        totalCaloriesBurnt < targetCaloriesBurnt
          ? 'Increase exercise duration to meet your caloric deficit goal.'
          : 'Great job! You’ve met or exceeded your caloric deficit goal.',
      ];

      return inertia.render('plans/analyze_exercise_logs', {
        plan: plans[0],
        exerciseLogs,
        totalCaloriesBurnt,
        totalDuration,
        targetCaloriesBurnt,
        progress,
        recommendations,
      });
    } catch (error) {
      console.error('Error analyzing exercise logs against plan:', error);
      return inertia.render('plans/analyze_exercise_logs', { errors: { message: 'Failed to analyze exercise logs', detail: error.message } }).flash('error', 'Failed to analyze exercise logs');
    }
  }
}