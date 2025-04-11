import type { HttpContext } from '@adonisjs/core/http';
import Plan from '#models/plan';
import Profile from '#models/profile';
import Diet from '#models/diet';
import Goal from '#models/goal';
import MealLog from '#models/meal_log';
import ExerciseLog from '#models/exercise_log';
import { createPlanValidator, updatePlanValidator } from '#validators/plan';

export default class PlansController {
  public async index({ request, response, auth }: HttpContext) {
    try {
      const user = await auth.authenticate();
      const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();

      const plans = await Plan.query()
        .where('user_id', user.id)
        .preload('profile')
        .preload('diet')
        .preload('allergy')
        .preload('goal')
        .preload('challenge')
        .preload('mealLog')
        .orderBy(sort, order)
        .paginate(page, per);

      return response.json(plans);
    } catch (error) {
      return response.status(401).json({
        message: 'You must be logged in to view plans',
      });
    }
  }

  public async store({ request, response, auth }: HttpContext) {
    try {
      const user = await auth.authenticate();
      const profile = await Profile.findByOrFail('user_id', user.id);

      const payload = await request.validateUsing(createPlanValidator);

      const plan = await Plan.create({
        userId: user.id,
        profileId: profile.id,
        ...payload,
      });

      return response.status(201).json({
        message: 'Plan created successfully',
        plan,
      });
    } catch (error) {
      return response.status(401).json({
        message: 'You must be logged in to create a plan',
      });
    }
  }

  public async show({ params, response }: HttpContext) {
    try {
      const plan = await Plan.query()
        .where('id', params.id)
        .preload('profile')
        .preload('diet')
        .preload('allergy')
        .preload('goal')
        .preload('challenge')
        .preload('mealLog')
        .firstOrFail();

      return response.json(plan);
    } catch (error) {
      return response.status(404).json({
        message: 'Plan not found',
      });
    }
  }

  public async update({ request, response, params, auth }: HttpContext) {
    try {
      await auth.authenticate();
      const plan = await Plan.findOrFail(params.id);
      const payload = await request.validateUsing(updatePlanValidator);

      plan.merge(payload);
      await plan.save();

      return response.json({
        message: 'Plan updated successfully',
        plan,
      });
    } catch (error) {
      return response.status(401).json({
        message: 'You must be logged in to update a plan',
      });
    }
  }

  public async destroy({ params, response }: HttpContext) {
    try {
      const plan = await Plan.findOrFail(params.id);
      await plan.delete();

      return response.json({
        message: 'Plan deleted successfully',
      });
    } catch (error) {
      return response.status(404).json({
        message: 'Plan not found',
      });
    }
  }

  public async analyzeMealLogsAgainstPlan({ auth, response }: HttpContext) {
    try {
      const user = await auth.authenticate();
      const diet = await Diet.query().where('user_id', user.id).firstOrFail();
      const goal = await Goal.query().where('user_id', user.id).firstOrFail();
      const mealLogs = await MealLog.query()
        .where('user_id', user.id)
        .where('date', new Date())
        .exec();

      const totalCalories = mealLogs.reduce((sum, log) => sum + log.calories, 0);
      const totalProteins = mealLogs.reduce((sum, log) => sum + log.proteins, 0);
      const totalCarbs = mealLogs.reduce((sum, log) => sum + log.carbs, 0);
      const totalFats = mealLogs.reduce((sum, log) => sum + log.fats, 0);

      const targetCalories = goal.targetCaloricIntake || 0;
      const targetProteins = diet.proteins ?? 0;
      const targetCarbs = diet.carbs ?? 0;
      const targetFats = diet.fats ?? 0;

      const progress = {
        calories: (totalCalories / targetCalories) * 100 || 0,
        proteins: (totalProteins / targetProteins) * 100 || 0,
        carbs: (totalCarbs / targetCarbs) * 100 || 0,
        fats: (totalFats / targetFats) * 100 || 0,
      };

      const recommendations = [
        `Your calorie intake is ${totalCalories} out of ${targetCalories} calories.`,
        totalProteins > targetProteins ? 'You have exceeded your daily protein goal.' : 'Increase your protein intake to meet your goal.',
        totalCarbs > targetCarbs ? 'You have exceeded your daily carb goal.' : 'Increase your carb intake to meet your goal.',
        totalFats > targetFats ? 'You have exceeded your daily fat goal.' : 'Increase your fat intake to meet your goal.',
      ];

      return response.json({
        dietPlan: diet,
        goal: goal,
        mealLogs: mealLogs,
        totalCalories: totalCalories,
        totalProteins: totalProteins,
        totalCarbs: totalCarbs,
        totalFats: totalFats,
        targetCalories: targetCalories,
        targetProteins: targetProteins,
        targetCarbs: targetCarbs,
        targetFats: targetFats,
        progress: progress,
        recommendations: recommendations,
      });
    } catch (error) {
      return response.status(401).json({
        message: 'You must be logged in to analyze meal logs against your plan',
      });
    }
  }

  public async analyzeExerciseLogsAgainstPlan({ auth, response }: HttpContext) {
    try {
      const user = await auth.authenticate();
      const goal = await Goal.query().where('user_id', user.id).firstOrFail();
      const exerciseLogs = await ExerciseLog.query()
        .where('user_id', user.id)
        .where('goal_id', goal.id)
        .where('date', new Date())
        .exec();

      const totalCaloriesBurnt = exerciseLogs.reduce((sum, log) => sum + log.caloriesBurnt, 0);
      const totalDuration = exerciseLogs.reduce((sum, log) => sum + log.durationMinutes, 0);

      const targetCaloriesBurnt = goal.targetCaloricDeficit || 0;

      const progress = {
        caloriesBurnt: (totalCaloriesBurnt / targetCaloriesBurnt) * 100 || 0,
      };

      const recommendations = [
        `You have burnt ${totalCaloriesBurnt} calories today. Your target is ${targetCaloriesBurnt} calories.`,
        `Consider increasing your exercise duration to meet your caloric deficit goals.`,
      ];

      return response.json({
        goal: goal,
        exerciseLogs: exerciseLogs,
        totalCaloriesBurnt: totalCaloriesBurnt,
        totalDuration: totalDuration,
        targetCaloriesBurnt: targetCaloriesBurnt,
        progress: progress,
        recommendations: recommendations,
      });
    } catch (error) {
      return response.status(401).json({
        message: 'You must be logged in to analyze exercise logs against your plan',
      });
    }
  }
}
