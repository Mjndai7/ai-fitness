import User from '#models/user';
import Challenge from '#models/challenge';
import { createChallengeValidator, updateChallengeValidator } from '#validators/challenge';
import { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';

export default class ChallengesController {
  public async index({ request, response }: HttpContext) {
    const { user_id, page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();

    let challengesQuery;
    if (user_id) {
      const user = await User.findOrFail(user_id);
      challengesQuery = user.related('challenges').query();
    } else {
      challengesQuery = Challenge.query();
    }

    challengesQuery = Challenge.filter(filters);
    const challenges = await challengesQuery.orderBy(sort, order).paginate(page, per);

    return response.json({ challenges });
  }
  public async store({ request, response }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const { challengeIds } = request.all();
      const user = await User.findOrFail(user_id);

      await user.related('challenges').attach(challengeIds);
      await user.load('challenges');

      return response.json({ user });
    } else {
      const payload = await request.validateUsing(createChallengeValidator);
      const challengeData = {
        name: payload.name,
        details: payload.details,
        exerciseType: payload.preferredExercise,
        bodyPart: payload.bodyPart,
        duration: payload.duration,
        scheduledDay: payload.scheduledDay ? DateTime.fromISO(payload.scheduledDay) : null,
        scheduledTime: payload.scheduledTime ? DateTime.fromFormat(payload.scheduledTime, 'HH:mm') : null,
      };
      const challenge = await Challenge.create(challengeData);

      return response.status(201).json({ challenge });
    }
  }

  public async show({ params, request, response }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const user = await User.findOrFail(user_id);
      const challenge = await user.related('challenges').query().where('id', params.id).firstOrFail();
      return response.json({ challenge });
    } else {
      const challenge = await Challenge.findOrFail(params.id);
      return response.json({ challenge });
    }
  }

  public async update({ request, response, params }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const { challengeIds } = request.all();
      const user = await User.findOrFail(user_id);

      await user.related('challenges').sync(challengeIds);
      await user.load('challenges');

      return response.json({ user });
    } else {
      const challenge = await Challenge.findOrFail(params.id);
      const payload = await request.validateUsing(updateChallengeValidator);

      const updatedData = {
        ...payload,
        scheduledDay: payload.scheduledDay ? DateTime.fromISO(payload.scheduledDay) : null,
        scheduledTime: payload.scheduledTime,
        duration: payload.duration,
      };

      await challenge.merge(updatedData).save();
      return response.json({ challenge });
    }
  }

  public async destroy({ params, request, response }: HttpContext) {
    const user_id = request.input('user_id');

    if (user_id) {
      const user = await User.findOrFail(user_id);
      await user.related('challenges').detach([params.id]);

      return response.json({ message: 'Challenge detached successfully', user });
    } else {
      const challenge = await Challenge.findOrFail(params.id);
      await challenge.delete();

      return response.json({ message: 'Challenge deleted successfully' });
    }
  }
}
