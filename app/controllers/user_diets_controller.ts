import User from '#models/user';
import Diet from '#models/diet';
import { validateCreate, validateUpdate } from '#validators/diet';
import type { HttpContext } from '@adonisjs/core/http';

export default class UserDietsController {
  /**
   * List all diets for a specific user
   */
  public async index({ request, params, response }: HttpContext) {
    const { userId } = params;
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();

    const user = await User.findOrFail(userId);
    const dietsQuery = user.related('diets').query();

    // Manually apply filters
    Object.entries(filters).forEach(([key, value]) => {
      dietsQuery.where(key, value);
    });

    const diets = await dietsQuery.orderBy(sort, order).paginate(per, page);
    return response.json(diets);
  }

  /**
   * Add a new diet for a specific user
   */
  public async store({ request, params, response }: HttpContext) {
    const { userId } = params;
    const rawPayload = request.body();
    const validatedPayload = await validateCreate(rawPayload);

    const user = await User.findOrFail(userId);
    const diet = await Diet.create(validatedPayload);
    await user.related('diets').attach([diet.id]);
    return response.status(201).json(diet);
  }

  /**
   * Show a specific diet for a user
   */
  public async show({ params, response }: HttpContext) {
    const { userId, dietId } = params;
    const user = await User.findOrFail(userId);
    const diet = await user.related('diets').query().where('id', dietId).firstOrFail();
    return response.json(diet);
  }

  /**
   * Update a specific diet for a user
   */
  public async update({ request, params, response }: HttpContext) {
    const { userId, dietId } = params;
    const rawPayload = request.body();
    const validatedPayload = await validateUpdate(rawPayload);

    const user = await User.findOrFail(userId);
    const diet = await user.related('diets').query().where('id', dietId).firstOrFail();
    await diet.merge(validatedPayload).save();
    return response.json(diet);
  }

  /**
   * Remove a diet from a user's list
   */
  public async destroy({ params, response }: HttpContext) {
    const { userId, dietId } = params;
    const user = await User.findOrFail(userId);
    const diet = await user.related('diets').query().where('id', dietId).firstOrFail();
    await user.related('diets').detach([diet.id]);
    return response.json({ message: 'Diet detached from user successfully' });
  }
}