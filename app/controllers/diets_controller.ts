import Diet from '#models/diet';
import User from '#models/user';
import { DateTime } from 'luxon';
import { dietValidator, updateDietValidator } from '#validators/diet';
import type { HttpContext } from '@adonisjs/core/http';

export default class DietsController {
  public async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();
    const dietQuery = Diet.filter(filters);
    const diets = await dietQuery.orderBy(sort, order).paginate(page, per);

    return inertia.render('diets/index', { diets });
  }

  public async show({ params, inertia }: HttpContext) {
    const userId = Number(params.userId);
    const user = await User.findOrFail(userId);

    const currentDate = DateTime.now().toISODate();
    const diet = await Diet.query()
      .where('user_id', userId)
      .andWhere('day', currentDate)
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
        day: diet.day?.toISODate(),
        nutritionChallenge: diet.nutritionChallenge,
        dietaryPreference: diet.dietaryPreference,
      }] : [],
      waterIntake: diet?.waterIntake || 0,
    };

    return inertia.render('diets/show', responseData);
  }

  public async store({ request, response }: HttpContext) {
    const payload = await dietValidator.validate(request.body());
    await Diet.create(payload);
    return response.redirect().toRoute('diets.index');
  }

  public async update({ request, params, response }: HttpContext) {
    const diet = await Diet.findOrFail(params.id);
    const payload = await updateDietValidator.validate(request.body());
    await diet.merge(payload).save();
    return response.redirect().toRoute('diets.show', { id: diet.id });
  }

  public async destroy({ params, response }: HttpContext) {
    const diet = await Diet.findOrFail(params.id);
    await diet.delete();
    return response.redirect().toRoute('diets.index');
  }
}
