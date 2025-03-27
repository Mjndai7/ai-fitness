import type { HttpContext } from '@adonisjs/core/http';
import Challenge from '#models/challenge';
import User from '#models/user';
import { createChallengeValidator, updateChallengeValidator } from '#validators/challenge';
import { DateTime } from 'luxon';

export default class ChallengesController {
  /**
   * Display a listing of the user's challenges
   */
  public async index({ auth, request, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
      const challenges = await user
        .related('challenges')
        .query()
        .orderBy(sort, order)
        .paginate(page, per);

      return response.json({
        status: 'success',
        data: challenges,
      });
    } catch (error) {
      console.error('Error fetching challenges:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch challenges',
        error: error.message,
      });
    }
  }

  /**
   * Store a newly created challenge
   */
  public async store({ auth, request, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const payload = await request.validateUsing(createChallengeValidator);

      let scheduledDayInstance: DateTime | null = null;
      if (payload.scheduledDay) {
        scheduledDayInstance = DateTime.fromFormat(payload.scheduledDay, 'yyyy-MM-dd');
        if (!scheduledDayInstance.isValid) {
          return response.status(400).json({
            status: 'error',
            message: 'Invalid date format for scheduledDay. Use YYYY-MM-DD',
          });
        }
        scheduledDayInstance = scheduledDayInstance.startOf('day');
      }

      let scheduledTimeInstance: DateTime | null = null;
      if (payload.scheduledTime) {
        const time = DateTime.fromFormat(payload.scheduledTime, 'HH:mm');
        if (!time.isValid) {
          return response.status(400).json({
            status: 'error',
            message: 'Invalid time format for scheduledTime. Use HH:mm',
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

      await user.related('challenges').attach([challenge.id]);

      return response.status(201).json({
        status: 'success',
        data: challenge,
        message: 'Challenge added successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error adding challenge:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to add challenge',
        error: error.message,
      });
    }
  }

  /**
   * Display a specific challenge
   */
  public async show({ auth, request, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const challengeId = request.param('id');
      if (!challengeId || isNaN(Number(challengeId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid challenge ID is required in the URL',
        });
      }

      const challenge = await user
        .related('challenges')
        .query()
        .where('challenges.id', Number(challengeId))
        .first();

      if (!challenge) {
        return response.status(404).json({
          status: 'error',
          message: 'Challenge not found for this user',
        });
      }

      return response.json({
        status: 'success',
        data: challenge,
      });
    } catch (error) {
      console.error('Error fetching challenge:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch challenge',
        error: error.message,
      });
    }
  }

  /**
   * Update a specific challenge
   */
  public async update({ auth, request, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const challengeId = request.param('id');
      if (!challengeId || isNaN(Number(challengeId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid challenge ID is required in the URL',
        });
      }

      const challenge = await user
        .related('challenges')
        .query()
        .where('challenges.id', Number(challengeId))
        .first();

      if (!challenge) {
        return response.status(404).json({
          status: 'error',
          message: 'Challenge not found for this user',
        });
      }

      const payload = await request.validateUsing(updateChallengeValidator);

      let scheduledDayInstance: DateTime | null = challenge.scheduledDay;
      if (payload.scheduledDay) {
        scheduledDayInstance = DateTime.fromFormat(payload.scheduledDay, 'yyyy-MM-dd');
        if (!scheduledDayInstance.isValid) {
          return response.status(400).json({
            status: 'error',
            message: 'Invalid date format for scheduledDay. Use YYYY-MM-DD',
          });
        }
        scheduledDayInstance = scheduledDayInstance.startOf('day');
      }

      let scheduledTimeInstance: DateTime | null = challenge.scheduledTime;
      if (payload.scheduledTime) {
        const time = DateTime.fromFormat(payload.scheduledTime, 'HH:mm');
        if (!time.isValid) {
          return response.status(400).json({
            status: 'error',
            message: 'Invalid time format for scheduledTime. Use HH:mm',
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

      const updatedChallenge = await challenge.merge({
        name: payload.name || challenge.name,
        details: payload.details || challenge.details,
        preferredExercise: payload.preferredExercise || challenge.preferredExercise,
        bodyPart: payload.bodyPart || challenge.bodyPart,
        duration: payload.duration || challenge.duration,
        scheduledDay: scheduledDayInstance,
        scheduledTime: scheduledTimeInstance, // Store as DateTime
      }).save();

      return response.json({
        status: 'success',
        data: updatedChallenge,
        message: 'Challenge updated successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error updating challenge:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update challenge',
        error: error.message,
      });
    }
  }

  /**
   * Remove a specific challenge
   */
  public async destroy({ auth, request, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const challengeId = request.param('id');
      if (!challengeId || isNaN(Number(challengeId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid challenge ID is required in the URL',
        });
      }

      const challenge = await user
        .related('challenges')
        .query()
        .where('challenges.id', Number(challengeId))
        .first();

      if (!challenge) {
        return response.status(404).json({
          status: 'error',
          message: 'Challenge not found for this user',
        });
      }

      await user.related('challenges').detach([challenge.id]);

      return response.json({
        status: 'success',
        message: 'Challenge removed successfully',
      });
    } catch (error) {
      console.error('Error removing challenge:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to remove challenge',
        error: error.message,
      });
    }
  }
}