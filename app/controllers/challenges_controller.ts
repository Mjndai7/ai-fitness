import User from '#models/user';
import Challenge from '#models/challenge';
import { createChallengeValidator, updateChallengeValidator } from '#validators/challenge';
import { HttpContext } from '@adonisjs/core/http';
import { DateTime } from 'luxon';

export default class CombinedController {
  /**
   * @index
   * Fetches challenges either for a specific user or all challenges.
   */
  async index({ params, request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();

    if (params.user_id) {
      const user = await User.findOrFail(params.user_id);
      const challenges = await user.related('challenges')
        .query()
        .orderBy(sort, order)
        .paginate(page, per);
      return inertia.render('components/Exercise/ExerciseSchedule', { challenges });
    } else {
      const challengeQuery = Challenge.filter(filters);
      const challenges = await challengeQuery.orderBy(sort, order).paginate(page, per);
      return inertia.render('components/Exercise/ExerciseSchedule', { challenges });
    } 
  }

  /**
   * @store
   * Adds a challenge to a user or creates a new challenge.
   */
  async store({ params, request, inertia }: HttpContext) {
    if (params.user_id) {
      const { challenge_id } = request.only(['challenge_id']);
      const user = await User.findOrFail(params.user_id);
      const challenge = await Challenge.findOrFail(challenge_id);
      await user.related('challenges').attach([challenge.id]);
      const challenges = await user.related('challenges').query();
      return inertia.render('components/Exercise/ExerciseSchedule', { challenges, success: 'Challenge added to user successfully' });
    } else {
      const payload = await request.validateUsing(createChallengeValidator);
      const challengeData = {
        ...payload,
        scheduledDay: payload.scheduledDay ? DateTime.fromISO(payload.scheduledDay) : null,
        scheduledTime: payload.scheduledTime ? DateTime.fromISO(payload.scheduledTime) : null,
      };
      await Challenge.create(challengeData);
      const challenges = await Challenge.all();
      return inertia.render('components/Exercise/ExerciseSchedule', { challenges, success: 'Challenge created successfully' });
    }
  }

  /**
   * @show
   * Retrieves details of a specific challenge, either for a user or generally.
   */
  async show({ params, inertia }: HttpContext) {
    if (params.user_id) {
      const user = await User.findOrFail(params.user_id);
      const challenge = await user.related('challenges').query().where('id', params.id).firstOrFail();
      return inertia.render('components/Exercise/ExerciseSchedule', { challenge });
    } else {
      const challenge = await Challenge.findOrFail(params.id);
      return inertia.render('components/Exercise/ExerciseSchedule', { challenge });
    }
  }

  /**
   * @update
   * Updates an existing challenge.
   */
  async update({ request, params, inertia }: HttpContext) {
    const challenge = await Challenge.findOrFail(params.id);
    const payload = await request.validateUsing(updateChallengeValidator);
    const updatedData = {
      ...payload,
      scheduledDay: payload.scheduledDay ? DateTime.fromISO(payload.scheduledDay) : null,
      scheduledTime: payload.scheduledTime ? DateTime.fromISO(payload.scheduledTime) : null,
    };
    challenge.merge(updatedData);
    await challenge.save();
    const challenges = await Challenge.all();
    return inertia.render('components/Exercise/ExerciseSchedule', { challenges, success: 'Challenge updated successfully' });
  }

  /**
   * @destroy
   * Removes a challenge from a user or deletes a challenge.
   */
  async destroy({ params, inertia }: HttpContext) {
    if (params.user_id) {
      const user = await User.findOrFail(params.user_id);
      const challenge = await Challenge.findOrFail(params.challenge_id);
      await user.related('challenges').detach([challenge.id]);
      const challenges = await user.related('challenges').query();
      return inertia.render('components/Exercise/ExerciseSchedule', { challenges, success: 'Challenge removed from user successfully' });
    } else {
      const challenge = await Challenge.findOrFail(params.id);
      await challenge.delete();
      const challenges = await Challenge.all();
      return inertia.render('components/Exercise/ExerciseSchedule', { challenges, success: 'Challenge deleted successfully' });
    }
  }
}
