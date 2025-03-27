import type { HttpContext } from '@adonisjs/core/http';
import Challenge from '#models/challenge';
import User from '#models/user';
import { createChallengeValidator, updateChallengeValidator } from '#validators/challenge';
import { DateTime } from 'luxon';

export default class ChallengesController {
  /**
   * Display a listing of the user's challenges
   */
  public async index({ auth, request, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { message: 'User not authenticated' },
      });
    }

    const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
    const challenges = await user
      .related('challenges') // Removed 'as const'
      .query()
      .orderBy(sort, order)
      .paginate(page, per);

    return inertia.render('challenges/index', {
      challenges: challenges.toJSON(), // Pass paginated challenges as props
    });
  }

  /**
   * Show the form for creating a new challenge
   */
  public async create({ auth, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { message: 'User not authenticated' },
      });
    }

    return inertia.render('challenges/create');
  }

  /**
   * Store a newly created challenge
   */
  public async store({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const payload = await request.validateUsing(createChallengeValidator);

      let scheduledDayInstance: DateTime | null = null;
      if (payload.scheduledDay) {
        scheduledDayInstance = DateTime.fromFormat(payload.scheduledDay, 'yyyy-MM-dd');
        if (!scheduledDayInstance.isValid) {
          return inertia.render('challenges/create', {
            errors: { scheduledDay: 'Invalid date format for scheduledDay. Use YYYY-MM-DD' },
            formData: payload,
          });
        }
        scheduledDayInstance = scheduledDayInstance.startOf('day');
      }

      let scheduledTimeInstance: DateTime | null = null;
      if (payload.scheduledTime) {
        const time = DateTime.fromFormat(payload.scheduledTime, 'HH:mm');
        if (!time.isValid) {
          return inertia.render('challenges/create', {
            errors: { scheduledTime: 'Invalid time format for scheduledTime. Use HH:mm' },
            formData: payload,
          });
        }
        // Use scheduledDay if provided, otherwise default to today
        scheduledTimeInstance = (scheduledDayInstance || DateTime.local()).set({
          hour: time.hour,
          minute: time.minute,
          second: 0,
          millisecond: 0,
        });
      }

      const challenge = await Challenge.create({
        name: payload.name || null,
        details: payload.details || null,
        preferredExercise: payload.preferredExercise,
        bodyPart: payload.bodyPart || null,
        duration: payload.duration || null,
        scheduledDay: scheduledDayInstance,
        scheduledTime: scheduledTimeInstance, // Store as DateTime
      });

      await user.related('challenges').attach([challenge.id]); // Removed 'as const'

      session.flash('success', 'Challenge added successfully');
      return response.redirect().toRoute('challenges.index');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('challenges/create', {
          errors: error.messages,
          formData: request.all(),
        });
      }
      console.error('Error adding challenge:', error);
      return inertia.render('challenges/create', {
        errors: { message: 'Failed to add challenge', detail: error.message },
        formData: request.all(),
      });
    }
  }

  /**
   * Display a specific challenge
   */
  public async show({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const challengeId = request.param('id');
      if (!challengeId || isNaN(Number(challengeId))) {
        return inertia.render('challenges/index', {
          errors: { message: 'Valid challenge ID is required in the URL' },
        });
      }

      const challenge = await user
        .related('challenges') // Removed 'as const'
        .query()
        .where('challenges.id', Number(challengeId))
        .first();

      if (!challenge) {
        return inertia.render('challenges/index', {
          errors: { message: 'Challenge not found for this user' },
        });
      }

      return inertia.render('challenges/show', {
        challenge: challenge.toJSON(), // Pass challenge as props
      });
    } catch (error) {
      console.error('Error fetching challenge:', error);
      return inertia.render('challenges/index', {
        errors: { message: 'Failed to fetch challenge', detail: error.message },
      });
    }
  }

  /**
   * Show the form for editing a challenge
   */
  public async edit({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const challengeId = request.param('id');
      if (!challengeId || isNaN(Number(challengeId))) {
        return inertia.render('challenges/index', {
          errors: { message: 'Valid challenge ID is required in the URL' },
        });
      }

      const challenge = await user
        .related('challenges') // Removed 'as const'
        .query()
        .where('challenges.id', Number(challengeId))
        .first();

      if (!challenge) {
        return inertia.render('challenges/index', {
          errors: { message: 'Challenge not found for this user' },
        });
      }

      return inertia.render('challenges/edit', {
        challenge: challenge.toJSON(), // Pass challenge as props for pre-filling form
      });
    } catch (error) {
      console.error('Error fetching challenge for edit:', error);
      return inertia.render('challenges/index', {
        errors: { message: 'Failed to fetch challenge for editing', detail: error.message },
      });
    }
  }

  /**
   * Update a specific challenge
   */
  public async update({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const challengeId = request.param('id');
      if (!challengeId || isNaN(Number(challengeId))) {
        return inertia.render('challenges/edit', {
          errors: { message: 'Valid challenge ID is required in the URL' },
          formData: request.all(),
        });
      }

      const challenge = await user
        .related('challenges') // Removed 'as const'
        .query()
        .where('challenges.id', Number(challengeId))
        .first();

      if (!challenge) {
        return inertia.render('challenges/index', {
          errors: { message: 'Challenge not found for this user' },
        });
      }

      const payload = await request.validateUsing(updateChallengeValidator);

      let scheduledDayInstance: DateTime | null = challenge.scheduledDay;
      if (payload.scheduledDay) {
        scheduledDayInstance = DateTime.fromFormat(payload.scheduledDay, 'yyyy-MM-dd');
        if (!scheduledDayInstance.isValid) {
          return inertia.render('challenges/edit', {
            errors: { scheduledDay: 'Invalid date format for scheduledDay. Use YYYY-MM-DD' },
            challenge: challenge.toJSON(),
            formData: payload,
          });
        }
        scheduledDayInstance = scheduledDayInstance.startOf('day');
      }

      let scheduledTimeInstance: DateTime | null = challenge.scheduledTime;
      if (payload.scheduledTime) {
        const time = DateTime.fromFormat(payload.scheduledTime, 'HH:mm');
        if (!time.isValid) {
          return inertia.render('challenges/edit', {
            errors: { scheduledTime: 'Invalid time format for scheduledTime. Use HH:mm' },
            challenge: challenge.toJSON(),
            formData: payload,
          });
        }
        // Use scheduledDay if provided, otherwise default to existing date or today
        scheduledTimeInstance = (scheduledDayInstance || challenge.scheduledTime || DateTime.local()).set({
          hour: time.hour,
          minute: time.minute,
          second: 0,
          millisecond: 0,
        });
      }

      await challenge.merge({
        name: payload.name || challenge.name,
        details: payload.details || challenge.details,
        preferredExercise: payload.preferredExercise || challenge.preferredExercise,
        bodyPart: payload.bodyPart || challenge.bodyPart,
        duration: payload.duration || challenge.duration,
        scheduledDay: scheduledDayInstance,
        scheduledTime: scheduledTimeInstance, // Store as DateTime
      }).save();

      session.flash('success', 'Challenge updated successfully');
      return response.redirect().toRoute('challenges.index');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('challenges/edit', {
          errors: error.messages,
          formData: request.all(),
          challenge: { id: request.param('id') }, // Pass challenge ID to re-fetch on error
        });
      }
      console.error('Error updating challenge:', error);
      return inertia.render('challenges/edit', {
        errors: { message: 'Failed to update challenge', detail: error.message },
        formData: request.all(),
        challenge: { id: request.param('id') },
      });
    }
  }

  /**
   * Remove a specific challenge
   */
  public async destroy({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const challengeId = request.param('id');
      if (!challengeId || isNaN(Number(challengeId))) {
        return inertia.render('challenges/index', {
          errors: { message: 'Valid challenge ID is required in the URL' },
        });
      }

      const challenge = await user
        .related('challenges') // Removed 'as const'
        .query()
        .where('challenges.id', Number(challengeId))
        .first();

      if (!challenge) {
        return inertia.render('challenges/index', {
          errors: { message: 'Challenge not found for this user' },
        });
      }

      await user.related('challenges').detach([challenge.id]); // Removed 'as const'

      session.flash('success', 'Challenge removed successfully');
      return response.redirect().toRoute('challenges.index');
    } catch (error) {
      console.error('Error removing challenge:', error);
      return inertia.render('challenges/index', {
        errors: { message: 'Failed to remove challenge', detail: error.message },
      });
    }
  }
}