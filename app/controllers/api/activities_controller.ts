import type { HttpContext } from '@adonisjs/core/http';
import Activity from '#models/activity';
import User from '#models/user';
import { createActivityValidator, updateActivityValidator } from '#validators/activity';

export default class ActivitiesController {
  /**
   * Display a listing of the user's activities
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
      const activities = await user
        .related('activities')
        .query()
        .orderBy(sort, order)
        .paginate(page, per);

      return response.json({
        status: 'success',
        data: activities,
      });
    } catch (error) {
      console.error('Error fetching activities:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch activities',
        error: error.message,
      });
    }
  }

  

  /**
   * Get a daily summary of the user's activities
   */
  public async dailySummary({ auth, request, response }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const date = request.input('date', new Date().toISOString().split('T')[0]); // Default to today

      const activities = await user
        .related('activities')
        .query()
        .whereRaw('DATE(created_at) = ?', [date])
        .preload('diet')
        .preload('challenge');

      const summary = activities.map((activity) => ({
        id: activity.id,
        category: activity.category,
        details: activity.details,
        diet: activity.diet ? activity.diet.name : null,
        challenge: activity.challenge ? activity.challenge.name : null,
        meta: activity.meta,
      }));

      return response.json({
        status: 'success',
        data: summary,
      });
    } catch (error) {
      console.error('Error fetching daily summary:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch daily summary',
        error: error.message,
      });
    }
  }

  /**
   * Store a new activity for the authenticated user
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

      const payload = await request.validateUsing(createActivityValidator);

      // Override userId to ensure it’s the authenticated user
      const activity = await user.related('activities').create({
        userId: user.id, // Ignore payload.userId for security
        category: payload.category,
        details: payload.details,
        meta: payload.meta || null, // Ensure undefined becomes null
        dietId: payload.dietId || null,
        challengeId: payload.challengeId || null,
      });

      return response.status(201).json({
        status: 'success',
        data: activity,
        message: 'Activity added successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error adding activity:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to add activity',
        error: error.message,
      });
    }
  }

  /**
   * Display a specific activity for the authenticated user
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

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid activity ID is required in the URL',
        });
      }

      const activity = await user
        .related('activities')
        .query()
        .where('id', Number(activityId))
        .first();

      if (!activity) {
        return response.status(404).json({
          status: 'error',
          message: 'Activity not found for this user',
        });
      }

      return response.json({
        status: 'success',
        data: activity,
      });
    } catch (error) {
      console.error('Error fetching activity:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch activity',
        error: error.message,
      });
    }
  }

  /**
   * Update a specific activity for the authenticated user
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

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid activity ID is required in the URL',
        });
      }

      const activity = await user
        .related('activities')
        .query()
        .where('id', Number(activityId))
        .first();

      if (!activity) {
        return response.status(404).json({
          status: 'error',
          message: 'Activity not found for this user',
        });
      }

      const payload = await request.validateUsing(updateActivityValidator);

      // Merge only provided fields, preserving existing values if not specified
      const updatedActivity = await activity.merge({
        category: payload.category !== undefined ? payload.category : activity.category,
        details: payload.details !== undefined ? payload.details : activity.details,
        meta: payload.meta !== undefined ? payload.meta : activity.meta,
        dietId: payload.dietId !== undefined ? payload.dietId : activity.dietId,
        challengeId: payload.challengeId !== undefined ? payload.challengeId : activity.challengeId,
        // userId is not updated as it’s immutable once set
      }).save();

      return response.json({
        status: 'success',
        data: updatedActivity,
        message: 'Activity updated successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error updating activity:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update activity',
        error: error.message,
      });
    }
  }

  /**
   * Remove a specific activity for the authenticated user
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

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid activity ID is required in the URL',
        });
      }

      const activity = await user
        .related('activities')
        .query()
        .where('id', Number(activityId))
        .first();

      if (!activity) {
        return response.status(404).json({
          status: 'error',
          message: 'Activity not found for this user',
        });
      }

      await activity.delete();

      return response.json({
        status: 'success',
        message: 'Activity removed successfully',
      });
    } catch (error) {
      console.error('Error removing activity:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to remove activity',
        error: error.message,
      });
    }
  }
}