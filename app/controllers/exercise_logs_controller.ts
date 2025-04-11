import type { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';
import ExerciseLog from '#models/exercise_log';
import User from '#models/user';
import { createExerciseLogValidator, updateExerciseLogValidator } from '#validators/exercise_log';

export default class ExerciseLogsController {
  public async index({ request, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const { page = 1, perPage = 10 } = request.qs();
      const exerciseLogs = await user
        .related('exerciseLogs')
        .query()
        .preload('challenge')
        .preload('goal')
        .paginate(page, perPage);

      return inertia.render('exercise_logs/index', { exerciseLogs });
    } catch (error) {
      console.error('Error fetching exercise logs:', error);
      return inertia.render('exercise_logs/index', { errors: { message: 'Failed to fetch exercise logs', detail: error.message } });
    }
  }

  public async show({ params, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const exerciseLog = await user
        .related('exerciseLogs')
        .query()
        .where('id', params.id)
        .preload('challenge')
        .preload('goal')
        .firstOrFail();

      return inertia.render('exercise_logs/show', { exerciseLog });
    } catch (error) {
      console.error('Error fetching exercise log:', error);
      return inertia.render('exercise_logs/show', { errors: { message: 'Exercise log not found', detail: error.message } });
    }
  }

  public async create({ inertia }: HttpContext) {
    return inertia.render('exercise_logs/create');
  }

  public async store({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const data = await request.validateUsing(createExerciseLogValidator);
      const exerciseLogData = {
        ...data,
        date: DateTime.fromJSDate(data.date), // Transform Date to DateTime
      };

      await user.related('exerciseLogs').create(exerciseLogData);

      return response.redirect().toRoute('exercise_logs.index');
    } catch (error) {
      console.error('Error creating exercise log:', error);
      return response.redirect().back().withErrors({ message: 'Failed to create exercise log', detail: error.message });
    }
  }

  public async edit({ params, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const exerciseLog = await user
        .related('exerciseLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      return inertia.render('exercise_logs/edit', { exerciseLog });
    } catch (error) {
      console.error('Error fetching exercise log for edit:', error);
      return inertia.render('exercise_logs/edit', { errors: { message: 'Exercise log not found', detail: error.message } });
    }
  }

  public async update({ request, params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const data = await request.validateUsing(updateExerciseLogValidator);
      const exerciseLog = await user
        .related('exerciseLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      const updateData = {
        ...data,
        ...(data.date && { date: DateTime.fromJSDate(data.date) }), // Only convert if date is present
      };

      await exerciseLog.merge(updateData).save();
      return response.redirect().toRoute('exercise_logs.index');
    } catch (error) {
      console.error('Error updating exercise log:', error);
      return response.redirect().back().withErrors({ message: 'Failed to update exercise log', detail: error.message });
    }
  }

  public async destroy({ params, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const exerciseLog = await user
        .related('exerciseLogs')
        .query()
        .where('id', params.id)
        .firstOrFail();

      await exerciseLog.delete();
      return response.redirect().toRoute('exercise_logs.index');
    } catch (error) {
      console.error('Error deleting exercise log:', error);
      return response.redirect().back().withErrors({ message: 'Exercise log not found', detail: error.message });
    }
  }

  public async getExercisePlan({ request, auth, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', { errors: { message: 'User not authenticated' } });
      }

      const dateInput = request.input('date', DateTime.now().toISODate());
      const date = DateTime.fromISO(dateInput);
      if (!date.isValid) {
        return inertia.render('exercise_logs/analyze', { errors: { message: 'Invalid date format. Use YYYY-MM-DD' } });
      }

      const goals = await user
        .related('goals')
        .query()
        .where('category', 'challenge')
        .orderBy('created_at', 'desc')
        .limit(1);
      if (!goals.length) {
        return inertia.render('exercise_logs/analyze', { errors: { message: 'No challenge-related goal found for user' } });
      }

      const challenges = await user.related('challenges').query().orderBy('created_at', 'desc').limit(1);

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

      return inertia.render('exercise_logs/analyze', {
        goal: goals[0],
        challenge: challenges[0] || null,
        exerciseLogs,
        totalCaloriesBurnt,
        totalDuration,
        targetCaloriesBurnt,
        progress,
        recommendations,
      });
    } catch (error) {
      console.error('Error analyzing exercise logs:', error);
      return inertia.render('exercise_logs/analyze', {
        errors: { message: 'Failed to analyze exercise logs', detail: error.message },
      });
    }
  }
}