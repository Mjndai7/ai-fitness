import type { HttpContext } from '@adonisjs/core/http';
import ExerciseLog from '#models/exercise_log';
import Goal from '#models/goal';
import { createExerciseLogValidator, updateExerciseLogValidator } from '#validators/exercise_log';

export default class ExerciseLogsController {
  public async index({ request, auth, inertia }: HttpContext) {
    const { page = 1, perPage = 10 } = request.qs();
    const user = await auth.authenticate();

    const exerciseLogs = await ExerciseLog.query()
      .where('user_id', user.id)
      .preload('challenge')
      .preload('goal')
      .paginate(page, perPage);

    return inertia.render('exercise_logs/index', { exerciseLogs });
  }

  public async show({ params, auth, inertia }: HttpContext) {
    const user = await auth.authenticate();

    const exerciseLog = await ExerciseLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .preload('challenge')
      .preload('goal')
      .firstOrFail();

    return inertia.render('exercise_logs/show', { exerciseLog });
  }

  public async store({ request, auth, response, inertia }: HttpContext) {
    try {
      const user = await auth.authenticate();
      const data = await request.validateUsing(createExerciseLogValidator);
<<<<<<< HEAD:app/controllers/exercise_log_controller.ts
=======
      const exerciseLogData = {
        ...data,
        date: DateTime.fromJSDate(data.date), // Transform Date to DateTime
      };

      await user.related('exerciseLogs').create(exerciseLogData);
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/exercise_logs_controller.ts

      const exerciseLog = new ExerciseLog();
      exerciseLog.fill(data);
      exerciseLog.userId = user.id;
      await exerciseLog.save();

      return response.redirect().toRoute('exerciseLogs.index');
    } catch (error) {
      return inertia.render('errors/unauthorized', {
        message: 'You must be logged in to create an exercise log',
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

<<<<<<< HEAD:app/controllers/exercise_log_controller.ts
      exerciseLog.merge(data);
      await exerciseLog.save();

=======
      const updateData = {
        ...data,
        ...(data.date && { date: DateTime.fromJSDate(data.date) }), // Only convert if date is present
      };

      await exerciseLog.merge(updateData).save();
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/exercise_logs_controller.ts
      return response.redirect().toRoute('exercise_logs.index');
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

<<<<<<< HEAD:app/controllers/exercise_log_controller.ts
  public async analyzeExerciseLogsAgainstPlan({ auth, inertia }: HttpContext) {
=======
  public async getExercisePlan({ request, auth, inertia }: HttpContext) {
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/exercise_logs_controller.ts
    try {
      const user = await auth.authenticate();

<<<<<<< HEAD:app/controllers/exercise_log_controller.ts
      const goal = await Goal.query().where('user_id', user.id).firstOrFail();
      const exerciseLogs = await ExerciseLog.query()
        .where('user_id', user.id)
        .where('goal_id', goal.id)
        .where('date', new Date())
        .exec();
=======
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
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/exercise_logs_controller.ts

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

      return inertia.render('exercise_logs/analyze', {
<<<<<<< HEAD:app/controllers/exercise_log_controller.ts
        goal: goal,
        exerciseLogs: exerciseLogs,
        totalCaloriesBurnt: totalCaloriesBurnt,
        totalDuration: totalDuration,
        targetCaloriesBurnt: targetCaloriesBurnt,
        progress: progress,
        recommendations: recommendations,
      });
    } catch (error) {
      return inertia.render('errors/unauthorized', {
        message: 'You must be logged in to analyze exercise logs against your plan',
=======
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
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/exercise_logs_controller.ts
      });
    }
  }
}
