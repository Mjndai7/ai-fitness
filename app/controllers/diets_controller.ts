import Diet from '#models/diet';
import User from '#models/user';
import { validateCreate, validateUpdate } from '#validators/diet';
import type { HttpContext } from '@adonisjs/core/http';

export default class DietsController {
  async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();
    const dietQuery = Diet.filter(filters);
    const diets = await dietQuery.orderBy(sort, order).paginate(page, per);

    return inertia.render('diet', { diets });
  }

  async show({ params, inertia }: HttpContext) {
    const userId = Number(params.userId);
    const user = await User.findOrFail(userId);

    const currentDate = new Date().toISOString().split('T')[0];
    const diet = await Diet.query()
      .where('user_id', userId)
      .andWhere('mealDate', currentDate)
      .first();

    const responseData = {
      user: {
        id: user.id,
        firstName: user.firstName,
      },
      meals: diet ? [{
        name: diet.name,
        details: diet.details,
        calories: diet.calories,
        proteins: diet.proteins,
        carbs: diet.carbs,
        mealType: diet.mealType,
        mealDate: diet.mealDate?.toISODate(),
      }] : [],
      waterIntake: diet?.waterIntake || 0,
    };

    return inertia.render('diet', responseData);
  }

  async store({ request, response }: HttpContext) {
    const payload = await validateCreate(request.body());
    const diet = await Diet.create(payload);
    return response.status(201).json(diet);
  }

  async update({ request, response, params }: HttpContext) {
    const diet = await Diet.findOrFail(params.id);
    const payload = await validateUpdate(request.body());
    await diet.merge(payload).save();
    return response.json(diet);
  }

  async destroy({ params, response }: HttpContext) {
    const diet = await Diet.findOrFail(params.id);
    await diet.delete();
    return response.json({ message: 'Diet deleted successfully' });
  }
}