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

    const exerciseLog = new ExerciseLog();
    exerciseLog.fill(data);
    exerciseLog.userId = user.id;
    await exerciseLog.save();

    return response.status(201).json(exerciseLog);
  }

  public async update({ request, params, auth, response }: HttpContext) {
    const user = auth.user!;
    const data = await request.validateUsing(updateExerciseLogValidator);

    const exerciseLog = await ExerciseLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .firstOrFail();

    exerciseLog.merge(data);
    await exerciseLog.save();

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
  }
}
