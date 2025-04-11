import type { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import MealLog from '#models/meal_log';
import User from '#models/user';
import { createMealLogValidator, updateMealLogValidator } from '#validators/meal_log';

export default class MealLogsInertiaController {
  public async index({ request, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const { page = 1, perPage = 10 } = request.qs();
      const mealLogs = await user
        .related('mealLogs')
        .query()
        .preload('diet')
        .preload('goal')
        .paginate(page, perPage);

      return inertia.render('meal_logs/index', { mealLogs });
    } catch (error) {
      console.error('Error fetching meal logs:', error);
      return inertia.render('meal_logs/index', { errors: { message: 'Failed to fetch meal logs', detail: error.message } });
    }
  }

  public async show({ params, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const mealLog = await user
        .related('mealLogs')
        .query()
        .where('id', params.id)
        .preload('diet')
        .preload('goal')
        .firstOrFail();

      return inertia.render('meal_logs/show', { mealLog });
    } catch (error) {
      console.error('Error fetching meal log:', error);
      return inertia.render('meal_logs/show', { errors: { message: 'Meal log not found', detail: error.message } });
    }
  }

  public async create({ inertia }: HttpContext) {
    return inertia.render('meal_logs/create');
  }

  public async store({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const data = await request.validateUsing(createMealLogValidator);
      await user.related('mealLogs').create(data);

      return response.redirect().toRoute('meal_logs.index');
    } catch (error) {
      console.error('Error creating meal log:', error);
      return response.redirect().back().withErrors({ message: 'Failed to create meal log', detail: error.message });
    }
  }

  public async edit({ params, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const mealLog = await user
        .related('mealLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      return inertia.render('meal_logs/edit', { mealLog });
    } catch (error) {
      console.error('Error fetching meal log for edit:', error);
      return inertia.render('meal_logs/edit', { errors: { message: 'Meal log not found', detail: error.message } });
    }
  }

  public async update({ request, params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const data = await request.validateUsing(updateMealLogValidator);
      const mealLog = await user
        .related('mealLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await mealLog.merge(data).save();
      return response.redirect().toRoute('meal_logs.index');
    } catch (error) {
      console.error('Error updating meal log:', error);
      return response.redirect().back().withErrors({ message: 'Failed to update meal log', detail: error.message });
    }
  }

  public async destroy({ params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const mealLog = await user
        .related('mealLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await mealLog.delete();
      return response.redirect().toRoute('meal_logs.index');
    } catch (error) {
      console.error('Error deleting meal log:', error);
      return response.redirect().back().withErrors({ message: 'Meal log not found', detail: error.message });
    }
  }

  public async getMealPlan({ request, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const dateInput = request.input('date', new Date().toISOString().split('T')[0]);
      const date = DateTime.fromISO(dateInput);
      if (!date.isValid) {
        return inertia.render('meal_logs/meal_plan', { errors: { message: 'Invalid date format. Use YYYY-MM-DD' } });
      }

      const goals = await user.related('goals').query().orderBy('created_at', 'desc').limit(1);
      const diets = await user.related('diets').query().orderBy('created_at', 'desc').limit(1);

      const mealLogsQuery = user
        .related('mealLogs')
        .query()
        .where('date', date.toISODate()!)
        .preload('diet')
        .preload('goal');
      if (goals.length && goals[0].id) {
        mealLogsQuery.where('goal_id', goals[0].id);
      }
      const mealLogs = await mealLogsQuery;

      const totalCalories = mealLogs.reduce((sum, log) => sum + log.calories, 0);
      const totalProteins = mealLogs.reduce((sum, log) => sum + log.proteins, 0);
      const totalCarbs = mealLogs.reduce((sum, log) => sum + log.carbs, 0);
      const totalFats = mealLogs.reduce((sum, log) => sum + log.fats, 0);
      const totalFiber = mealLogs.reduce((sum, log) => sum + (log.fiber || 0), 0);
      const totalVitaminA = mealLogs.reduce((sum, log) => sum + (log.vitaminA || 0), 0);
      const totalVitaminC = mealLogs.reduce((sum, log) => sum + (log.vitaminC || 0), 0);
      const totalCalcium = mealLogs.reduce((sum, log) => sum + (log.calcium || 0), 0);
      const totalIron = mealLogs.reduce((sum, log) => sum + (log.iron || 0), 0);

      const targetCalories = goals.length ? goals[0].targetCaloricIntake || 0 : 0;
      const targetProteins = diets.length ? diets[0].proteins || 0 : 0;
      const targetCarbs = diets.length ? diets[0].carbs || 0 : 0;
      const targetFats = diets.length ? diets[0].fats || 0 : 0;
      const caloricDeficit = goals.length ? goals[0].targetCaloricDeficit || 0 : 0;

      const isComparison = request.input('compare', false);
      const tipsOrRecommendations = isComparison
        ? [
            `Your calorie intake is ${totalCalories} out of ${targetCalories} calories.`,
            totalProteins > targetProteins ? 'Exceeded protein goal.' : 'Increase protein intake.',
            totalCarbs > targetCarbs ? 'Exceeded carb goal.' : 'Increase carb intake.',
            totalFats > targetFats ? 'Exceeded fat goal.' : 'Increase fat intake.',
          ]
        : [
            `Consumed ${totalCalories} calories today. Target: ${targetCalories}.`,
            `Caloric deficit: ${caloricDeficit} calories.`,
            `Adjust portions to meet caloric goals.`,
            `Ensure sufficient protein intake.`,
          ];

      return inertia.render('meal_logs/meal_plan', {
        mealPlan: diets[0] || null,
        goal: goals[0] || null,
        mealLogs,
        totalCalories,
        totalProteins,
        totalCarbs,
        totalFats,
        totalFiber,
        totalVitaminA,
        totalVitaminC,
        totalCalcium,
        totalIron,
        targetCalories,
        targetProteins,
        targetCarbs,
        targetFats,
        caloricDeficit,
        progress: {
          calories: targetCalories ? (totalCalories / targetCalories) * 100 : 0,
          proteins: targetProteins ? (totalProteins / targetProteins) * 100 : 0,
          carbs: targetCarbs ? (totalCarbs / targetCarbs) * 100 : 0,
          fats: targetFats ? (totalFats / targetFats) * 100 : 0,
        },
        [isComparison ? 'recommendations' : 'tips']: tipsOrRecommendations,
      });
    } catch (error) {
      console.error('Error fetching meal plan:', error);
      return inertia.render('meal_logs/meal_plan', { errors: { message: 'Failed to fetch meal plan', detail: error.message } }).flash('error', 'Failed to fetch meal plan');
    }
  }

  public async getNutritionFacts({ auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const mealLogs = await user.related('mealLogs').query();

      const totalCalories = mealLogs.reduce((sum, log) => sum + log.calories, 0);
      const totalProteins = mealLogs.reduce((sum, log) => sum + log.proteins, 0);
      const totalCarbs = mealLogs.reduce((sum, log) => sum + log.carbs, 0);
      const totalFats = mealLogs.reduce((sum, log) => sum + log.fats, 0);
      const totalFiber = mealLogs.reduce((sum, log) => sum + (log.fiber || 0), 0);
      const totalVitaminA = mealLogs.reduce((sum, log) => sum + (log.vitaminA || 0), 0);
      const totalVitaminC = mealLogs.reduce((sum, log) => sum + (log.vitaminC || 0), 0);
      const totalCalcium = mealLogs.reduce((sum, log) => sum + (log.calcium || 0), 0);
      const totalIron = mealLogs.reduce((sum, log) => sum + (log.iron || 0), 0);

      return inertia.render('meal_logs/nutrition_facts', {
        totalCalories,
        totalProteins,
        totalCarbs,
        totalFats,
        totalFiber,
        totalVitaminA,
        totalVitaminC,
        totalCalcium,
        totalIron,
      });
    } catch (error) {
      console.error('Error fetching nutrition facts:', error);
      return inertia.render('meal_logs/nutrition_facts', { errors: { message: 'Failed to fetch nutrition facts', detail: error.message } }).flash('error', 'Failed to fetch nutrition facts');
    }
  }
}