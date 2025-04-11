import type { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import MealLog from '#models/meal_log';
import User from '#models/user';
import { createMealLogValidator, updateMealLogValidator } from '#validators/meal_log';

export default class MealLogsController {
  public async index({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const { page = 1, perPage = 10 } = request.qs();
      const mealLogs = await user
        .related('mealLogs')
        .query()
        .preload('diet')
        .preload('goal')
        .paginate(page, perPage);

      return response.json({ status: 'success', data: mealLogs });
    } catch (error) {
      console.error('Error fetching meal logs:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to fetch meal logs', error: error.message });
    }
  }

  public async show({ params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const mealLog = await user
        .related('mealLogs')
        .query()
        .where('id', params.id)
        .preload('diet')
        .preload('goal')
        .firstOrFail();

      return response.json({ status: 'success', data: mealLog });
    } catch (error) {
      console.error('Error fetching meal log:', error);
      return response.status(404).json({ status: 'error', message: 'Meal log not found' });
    }
  }

  public async store({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const data = await request.validateUsing(createMealLogValidator);
      const mealLog = await user.related('mealLogs').create(data);

      await mealLog.load('diet');
      await mealLog.load('goal');

      return response.status(201).json({ status: 'success', data: mealLog, message: 'Meal log created' });
    } catch (error) {
      console.error('Error creating meal log:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to create meal log', error: error.message });
    }
  }

  public async update({ request, params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const data = await request.validateUsing(updateMealLogValidator);
      const mealLog = await user
        .related('mealLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await mealLog.merge(data).save();
      await mealLog.load('diet');
      await mealLog.load('goal');

      return response.json({ status: 'success', data: mealLog, message: 'Meal log updated' });
    } catch (error) {
      console.error('Error updating meal log:', error);
      return response.status(404).json({ status: 'error', message: 'Meal log not found' });
    }
  }

  public async destroy({ params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const mealLog = await user
        .related('mealLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await mealLog.delete();
      return response.json({ status: 'success', message: 'Meal log deleted successfully' });
    } catch (error) {
      console.error('Error deleting meal log:', error);
      return response.status(404).json({ status: 'error', message: 'Meal log not found' });
    }
  }

  public async getMealPlan({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const dateInput = request.input('date', new Date().toISOString().split('T')[0]);
      const date = DateTime.fromISO(dateInput);
      if (!date.isValid) {
        return response.status(400).json({ status: 'error', message: 'Invalid date format. Use YYYY-MM-DD' });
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

      return response.json({
        status: 'success',
        data: {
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
        },
      });
    } catch (error) {
      console.error('Error fetching meal plan:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to fetch meal plan', error: error.message });
    }
  }

  public async getNutritionFacts({ auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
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

      return response.json({
        status: 'success',
        data: {
          totalCalories,
          totalProteins,
          totalCarbs,
          totalFats,
          totalFiber,
          totalVitaminA,
          totalVitaminC,
          totalCalcium,
          totalIron,
        },
      });
    } catch (error) {
      console.error('Error fetching nutrition facts:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to fetch nutrition facts', error: error.message });
    }
  }

}