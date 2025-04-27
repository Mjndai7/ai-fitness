import type { HttpContext } from '@adonisjs/core/http';
import ExerciseLog from '#models/exercise_log';
import Goal from '#models/goal';
import Challenge from '#models/challenge';
import { createExerciseLogValidator, updateExerciseLogValidator } from '#validators/exercise_log';
import { DateTime } from 'luxon';

export default class ExerciseLogsController {
  public async index({ request, auth, inertia }: HttpContext) {
    const { page = 1, perPage = 10 } = request.qs();
    const user = await auth.authenticate();

    const exerciseLogs = await ExerciseLog.query()
      .where('user_id', user.id)
      .preload('challenge')
      .preload('goal')
      .paginate(page, perPage);

    return inertia.render('exercise-logs/index', { exerciseLogs });
  }

 public async create({ auth, inertia }: HttpContext) {
  try {
    const user = await auth.authenticate();

    const challenges = await user.related('challenges').query();
    const goals = await user.related('goals').query().where('category', 'challenge');

    return inertia.render('exercise-logs/create', {
      challenges,
      goals,
    });
  } catch (error) {
    console.error('Error in create:', error);

    return inertia.render('errors/unexpected', {
      message: 'Something went wrong while loading the create page.',
      detail: error.message,
    });
  }
}


  public async show({ params, auth, inertia }: HttpContext) {
    const user = await auth.authenticate();

    const exerciseLog = await ExerciseLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .preload('challenge')
      .preload('goal')
      .firstOrFail();

    return inertia.render('exercise-logs/show', { exerciseLog });
  }

  public async store({ request, auth, inertia, response}: HttpContext) {
  try {
    const user = await auth.authenticate();
    const data = await request.validateUsing(createExerciseLogValidator);

    const exerciseLog = new ExerciseLog();
    exerciseLog.fill(data);
    exerciseLog.userId = user.id;
   await exerciseLog.save()
    return response.redirect().toPath('/exercise-logs') // ✅ Correct

  } catch (error) {
    console.error('❌ Error creating exercise log:', error);

    if (error.messages) {
      return inertia.render('exercise-logs/create', {
        errors: error.messages,
      });
    }

    return inertia.render('exercise-logs/create', {
      errors: {
        message: 'Something went wrong while creating the exercise log.',
        detail: error.message,
      },
    });
  }
}


  public async update({ request, params, auth, response, inertia }: HttpContext) {
    try {
      const user = await auth.authenticate();
      const data = await request.validateUsing(updateExerciseLogValidator);

      const exerciseLog = await ExerciseLog.query()
        .where('user_id', user.id)
        .where('id', params.id)
        .firstOrFail();

      const updateData = {
        ...data,
        ...(data.date && { date: DateTime.fromJSDate(data.date) }),
      };

      await exerciseLog.merge(updateData).save();
      return response.redirect().toRoute('exerciseLogs.index');
    } catch (error) {
      return inertia.render('errors/unauthorized', {
        message: 'You must be logged in to update an exercise log',
      });
    }
  }

  public async destroy({ params, auth, response, inertia }: HttpContext) {
    try {
      const user = await auth.authenticate();

      const exerciseLog = await ExerciseLog.query()
        .where('user_id', user.id)
        .where('id', params.id)
        .firstOrFail();

      await exerciseLog.delete();

      return response.redirect().toRoute('exerciseLogs.index');
    } catch (error) {
      return inertia.render('errors/notFound', {
        message: 'Exercise log not found',
      });
    }
  }

  public async getExercisePlan({ request, auth, inertia }: HttpContext) {
    try {
      const user = await auth.authenticate();

      const dateInput = request.input('date', DateTime.now().toISODate());
      const date = DateTime.fromISO(dateInput);
      if (!date.isValid) {
        return inertia.render('exercise-logs/analyze', { errors: { message: 'Invalid date format. Use YYYY-MM-DD' } });
      }

      const goals = await Goal.query()
        .where('user_id', user.id)
        .andWhere('category', 'challenge')
        .orderBy('created_at', 'desc')
        .limit(1);

      if (!goals.length) {
        return inertia.render('exercise-logs/analyze', { errors: { message: 'No challenge-related goal found for user' } });
      }

      const challenges = await Challenge.query().where('user_id', user.id).orderBy('created_at', 'desc').limit(1);

      const exerciseLogs = await ExerciseLog.query()
        .where('user_id', user.id)
        .andWhere('date', date.toISODate()!)
        .andWhere('goal_id', goals[0].id)
        .preload('challenge')
        .preload('goal');

      const totalCaloriesBurnt = exerciseLogs.reduce((sum, log) => sum + log.caloriesBurnt, 0);
      const totalDuration = exerciseLogs.reduce((sum, log) => sum + log.durationMinutes, 0);
      const targetCaloriesBurnt = goals[0].targetCaloricDeficit || 0;

      const progress = {
        caloriesBurnt: (totalCaloriesBurnt / targetCaloriesBurnt) * 100 || 0,
      };

      const recommendations = [
        `You have burnt ${totalCaloriesBurnt} calories today. Your target is ${targetCaloriesBurnt} calories.`,
        `Consider increasing your exercise duration to meet your caloric deficit goals.`,
      ];

      return inertia.render('exercise-logs/analyze', {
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
      return inertia.render('exercise-logs/analyze', {
        errors: { message: 'Failed to analyze exercise logs', detail: error.message },
      });
    }
  }
}
