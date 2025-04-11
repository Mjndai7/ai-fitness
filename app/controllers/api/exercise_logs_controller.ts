import type { HttpContext } from '@adonisjs/core/http';
import ExerciseLog from '#models/exercise_log';
import Goal from '#models/goal';
import { createExerciseLogValidator, updateExerciseLogValidator } from '#validators/exercise_log';

export default class ExerciseLogsController {
  public async index({ request, auth, response }: HttpContext) {
    const { page = 1, perPage = 10 } = request.qs();
    const user = auth.user!;

    const exerciseLogs = await ExerciseLog.query()
      .where('user_id', user.id)
      .preload('challenge')
      .preload('goal')
      .paginate(page, perPage);

    return response.json(exerciseLogs);
  }

  public async show({ params, auth, response }: HttpContext) {
    const user = auth.user!;

    const exerciseLog = await ExerciseLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .preload('challenge')
      .preload('goal')
      .firstOrFail();

    return response.json(exerciseLog);
  }

  public async store({ request, auth, response }: HttpContext) {
    const user = auth.user!;
    const data = await request.validateUsing(createExerciseLogValidator);

<<<<<<< HEAD:app/controllers/api/exercise_log_controller.ts
    const exerciseLog = new ExerciseLog();
    exerciseLog.fill(data);
    exerciseLog.userId = user.id;
    await exerciseLog.save();
=======
      const data = await request.validateUsing(createExerciseLogValidator);
      // Convert validated date (JS Date) to luxon DateTime
      const exerciseLogData = {
        ...data,
        date: DateTime.fromJSDate(data.date), // Transform Date to DateTime
      };

      const exerciseLog = await user.related('exerciseLogs').create(exerciseLogData);
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/api/exercise_logs_controller.ts

    return response.status(201).json(exerciseLog);
  }

  public async update({ request, params, auth, response }: HttpContext) {
    const user = auth.user!;
    const data = await request.validateUsing(updateExerciseLogValidator);

    const exerciseLog = await ExerciseLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .firstOrFail();

<<<<<<< HEAD:app/controllers/api/exercise_log_controller.ts
    exerciseLog.merge(data);
    await exerciseLog.save();
=======
      // Convert date to DateTime if provided in the update data
      const updateData = {
        ...data,
        ...(data.date && { date: DateTime.fromJSDate(data.date) }), // Only convert if date is present
      };

      await exerciseLog.merge(updateData).save();
      await exerciseLog.load('challenge');
      await exerciseLog.load('goal');
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/api/exercise_logs_controller.ts

    return response.json(exerciseLog);
  }

  public async destroy({ params, auth, response }: HttpContext) {
    const user = auth.user!;

    const exerciseLog = await ExerciseLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .firstOrFail();

    await exerciseLog.delete();

    return response.json({ message: 'Exercise log deleted successfully' });
  }

<<<<<<< HEAD:app/controllers/api/exercise_log_controller.ts
  public async analyzeExerciseLogsAgainstPlan({ auth, response }: HttpContext) {
    const user = auth.user!;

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
=======
  public async getExercisePlan({ request, auth, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({ status: 'error', message: 'User not authenticated' });
      }
  
      const dateInput = request.input('date', DateTime.now().toISODate());
      const date = DateTime.fromISO(dateInput);
  
      if (!date.isValid) {
        return response.status(400).json({ status: 'error', message: 'Invalid date format. Use YYYY-MM-DD' });
      }
  
      const goals = await user.related('goals')
        .query()
        .where('category', 'challenge')
        .orderBy('created_at', 'desc')
        .limit(1);
  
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
  
      return response.json({
        status: 'success',
        data: {
          goal: goals[0],
          challenge: challenges[0] || null, // changed 'challenge' to 'challenges'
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
>>>>>>> a75c6ecc0600df424ea708fbc0f05bebe6f53aa3:app/controllers/api/exercise_logs_controller.ts
  }
}
