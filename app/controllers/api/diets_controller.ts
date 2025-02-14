import Diet from '#models/diet';
import User from '#models/user';
import { dietValidator, updateDietValidator } from '#validators/diet';
import type { HttpContext } from '@adonisjs/core/http';

export default class DietsController {
  public async index({ request, response }: HttpContext) {
    const { user_id, page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();

    let dietsQuery;
    if (user_id) {
      const user = await User.findOrFail(user_id);
      dietsQuery = user.related('diets').query();
    } else {
      dietsQuery = Diet.query();
    }

    dietsQuery = Diet.filter(filters);
    const diets = await dietsQuery.orderBy(sort, order).paginate(page, per);

    return response.json({ diets });
  }

  public async store({ request, response }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const { dietIds } = request.all();
      const user = await User.findOrFail(user_id);

      await user.related('diets').attach(dietIds);
      await user.load('diets');

      return response.json({ user });
    } else {
      const payload = await dietValidator.validate(request.body());
      const diet = await Diet.create(payload);

      return response.status(201).json({ diet });
    }
  }

  public async show({ params, request, response }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const user = await User.findOrFail(user_id);
      const diet = await user.related('diets').query().where('id', params.id).firstOrFail();
      return response.json({ diet });
    } else {
      const diet = await Diet.findOrFail(params.id);
      return response.json({ diet });
    }
  }

  public async update({ request, response, params }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const { dietIds } = request.all();
      const user = await User.findOrFail(user_id);

      await user.related('diets').sync(dietIds);
      await user.load('diets');

      return response.json({ user });
    } else {
      const diet = await Diet.findOrFail(params.id);
      const payload = await updateDietValidator.validate(request.body());

      await diet.merge(payload).save();
      return response.json({ diet });
    }
  }

  public async destroy({ params, request, response }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const user = await User.findOrFail(user_id);
      await user.related('diets').detach([params.id]);

      return response.json({ message: 'Diet detached successfully', user });
    } else {
      const diet = await Diet.findOrFail(params.id);
      await diet.delete();

      return response.json({ message: 'Diet deleted successfully' });
    }
  }
}
