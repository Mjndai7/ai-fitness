import type { HttpContext } from '@adonisjs/core/http';
import Activity from '#models/activity';
import User from '#models/user';
import { createActivityValidator, updateActivityValidator } from '#validators/activity';

export default class ActivitiesController {
  /**
   * Display a listing of the user's activities
   */
  public async index({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.redirect('/login');
      }

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
      const activities = await user
        .related('activities')
        .query()
        .orderBy(sort, order)
        .paginate(page, per);

      return inertia.render('activity/index', {
        activities,
      });
    } catch (error) {
      console.error('Error fetching activities:', error);
      return inertia.render('errors/500', {
        message: 'Failed to fetch activities',
      });
    }
  }

  /**
   * Show the form for creating a new activity
   */
  public async create({ auth, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined;
    if (!user) {
      return inertia.redirect('/login');
    }

    return inertia.render('activity/create');
  }

  /**
   * Store a new activity for the authenticated user
   */
  public async store({ auth, request, response, session }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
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

      session.flash('success', 'Activity added successfully');
      return response.redirect('/activity');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        session.flash('errors', error.messages);
        return response.redirect().back();
      }
      console.error('Error adding activity:', error);
      session.flash('error', 'Failed to add activity');
      return response.redirect().back();
    }
  }

  /**
   * Display a specific activity for the authenticated user
   */
  public async show({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.redirect('/login');
      }

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        return inertia.render('errors/400', {
          message: 'Valid activity ID is required in the URL',
        });
      }

      const activity = await user
        .related('activities')
        .query()
        .where('id', Number(activityId))
        .first();

      if (!activity) {
        return inertia.render('errors/404', {
          message: 'Activity not found for this user',
        });
      }

      return inertia.render('activity/show', { activity });
    } catch (error) {
      console.error('Error fetching activity:', error);
      return inertia.render('errors/500', {
        message: 'Failed to fetch activity',
      });
    }
  }

  /**
   * Show the form for editing an existing activity
   */
  public async edit({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.redirect('/login');
      }

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        return inertia.render('errors/400', {
          message: 'Valid activity ID is required in the URL',
        });
      }

      const activity = await user
        .related('activities')
        .query()
        .where('id', Number(activityId))
        .first();

      if (!activity) {
        return inertia.render('errors/404', {
          message: 'Activity not found for this user',
        });
      }

      return inertia.render('activity/edit', { activity });
    } catch (error) {
      console.error('Error loading edit form:', error);
      return inertia.render('errors/500', {
        message: 'Failed to load edit form',
      });
    }
  }

  /**
   * Update a specific activity for the authenticated user
   */
  public async update({ auth, request, response, session }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        session.flash('error', 'Valid activity ID is required in the URL');
        return response.redirect().back();
      }

      const activity = await user
        .related('activities')
        .query()
        .where('id', Number(activityId))
        .first();

      if (!activity) {
        session.flash('error', 'Activity not found for this user');
        return response.redirect('/activity');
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

      session.flash('success', 'Activity updated successfully');
      return response.redirect('/activity');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        session.flash('errors', error.messages);
        return response.redirect().back();
      }
      console.error('Error updating activity:', error);
      session.flash('error', 'Failed to update activity');
      return response.redirect().back();
    }
  }

  /**
   * Remove a specific activity for the authenticated user
   */
  public async destroy({ auth, request, response, session }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        session.flash('error', 'Valid activity ID is required in the URL');
        return response.redirect().back();
      }

      const activity = await user
        .related('activities')
        .query()
        .where('id', Number(activityId))
        .first();

      if (!activity) {
        session.flash('error', 'Activity not found for this user');
        return response.redirect('/activity');
      }

      await activity.delete();

      session.flash('success', 'Activity removed successfully');
      return response.redirect('/activity');
    } catch (error) {
      console.error('Error removing activity:', error);
      session.flash('error', 'Failed to remove activity');
      return response.redirect().back();
    }
  }

  /**
   * Get a daily summary of the user's activities (optional for Inertia)
   */
  public async dailySummary({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.redirect('/login');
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

      return inertia.render('activity/daily_summary', { summary, date });
    } catch (error) {
      console.error('Error fetching daily summary:', error);
      return inertia.render('errors/500', {
        message: 'Failed to fetch daily summary',
      });
    }
  }
}