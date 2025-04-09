import type { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import ExerciseLog from '#models/exercise_log';
import User from '#models/user';
import { createExerciseLogValidator, updateExerciseLogValidator } from '#validators/exercise_log';

export default class ExerciseLogsController {
  public async index({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const { page = 1, perPage = 10 } = request.qs();
      const exerciseLogs = await user
        .related('exerciseLogs')
        .query()
        .preload('challenge')
        .preload('goal')
        .paginate(page, perPage);

      return response.json({ status: 'success', data: exerciseLogs });
    } catch (error) {
      console.error('Error fetching exercise logs:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to fetch exercise logs', error: error.message });
    }
  }

  public async show({ params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const exerciseLog = await user
        .related('exerciseLogs')
        .query()
        .where('id', params.id)
        .preload('challenge')
        .preload('goal')
        .firstOrFail();

      return response.json({ status: 'success', data: exerciseLog });
    } catch (error) {
      console.error('Error fetching exercise log:', error);
      return response.status(404).json({ status: 'error', message: 'Exercise log not found' });
    }
  }

  public async store({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const data = await request.validateUsing(createExerciseLogValidator);
      const exerciseLog = await user.related('exerciseLogs').create(data);

      await exerciseLog.load('challenge');
      await exerciseLog.load('goal');

      return response.status(201).json({ status: 'success', data: exerciseLog, message: 'Exercise log created' });
    } catch (error) {
      console.error('Error creating exercise log:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to create exercise log', error: error.message });
    }
  }

  public async update({ request, params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const data = await request.validateUsing(updateExerciseLogValidator);
      const exerciseLog = await user
        .related('exerciseLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await exerciseLog.merge(data).save();
      await exerciseLog.load('challenge');
      await exerciseLog.load('goal');

      return response.json({ status: 'success', data: exerciseLog, message: 'Exercise log updated' });
    } catch (error) {
      console.error('Error updating exercise log:', error);
      return response.status(404).json({ status: 'error', message: 'Exercise log not found' });
    }
  }

  public async destroy({ params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }

      const exerciseLog = await user
        .related('exerciseLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await exerciseLog.delete();
      return response.json({ status: 'success', message: 'Exercise log deleted successfully' });
    } catch (error) {
      console.error('Error deleting exercise log:', error);
      return response.status(404).json({ status: 'error', message: 'Exercise log not found' });
    }
  }

  public async analyzeExerciseLogsAgainstPlan({ request, auth, response }: HttpContext) {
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
      if (!goals.length) {
        return response.status(404).json({ status: 'error', message: 'No goal found for user' });
      }

      const exerciseLogs = await user
        .related('exerciseLogs')
        .query()
        .where('date', date.toISODate()!)
        .where('goal_id', goals[0].id)
        .preload('challenge')
        .preload('goal');

      const totalCaloriesBurnt = exerciseLogs.reduce((sum, log) => sum + log.caloriesBurnt, 0);
      const totalDuration = exerciseLogs.reduce((sum, log) => sum + log.durationMinutes, 0);

      const targetCaloriesBurnt = goals[0].targetCaloricDeficit || 0;

      const progress = {
        caloriesBurnt: targetCaloriesBurnt ? (totalCaloriesBurnt / targetCaloriesBurnt) * 100 : 0,
      };

      const recommendations = [
        `You have burnt ${totalCaloriesBurnt} calories today. Your target is ${targetCaloriesBurnt} calories.`,
        totalCaloriesBurnt < targetCaloriesBurnt
          ? 'Consider increasing your exercise duration to meet your caloric deficit goals.'
          : 'Great job! You’ve met or exceeded your caloric deficit goal.',
      ];

      return response.json({
        status: 'success',
        data: {
          goal: goals[0],
          exerciseLogs,
          totalCaloriesBurnt,
          totalDuration,
          targetCaloriesBurnt,
          progress,
          recommendations,
        },
      });
    } catch (error) {
      console.error('Error analyzing exercise logs:', error);
      return response.status(500).json({ status: 'error', message: 'Failed to analyze exercise logs', error: error.message });
    }
  }
}