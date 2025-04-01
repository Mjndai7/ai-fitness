import type { HttpContext } from '@adonisjs/core/http';
import Activity from '#models/activity';
import User from '#models/user';
import { createActivityValidator, updateActivityValidator } from '#validators/activity';

export default class ActivitiesController {
  public async index({ auth, request, response, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
      const activities = await user
        .related('activities')
        .query()
        .orderBy(sort, order)
        .paginate(page, per);

      return inertia.render('activity/index', { activities });
    } catch (error) {
      console.error('Error fetching activities:', error);
      return inertia.render('errors/500', { message: 'Failed to fetch activities' });
    }
  }

  public async create({ auth, response, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined;
    if (!user) {
      return response.redirect('/login');
    }

    return inertia.render('activity/create');
  }

  public async store({ auth, request, response, session }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const payload = await request.validateUsing(createActivityValidator);

      const activity = await user.related('activities').create({
        userId: user.id,
        category: payload.category,
        details: payload.details,
        meta: payload.meta || null,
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

  public async show({ auth, request, response, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        return inertia.render('errors/400', { message: 'Valid activity ID is required in the URL' });
      }

      const activity = await user.related('activities').query().where('id', Number(activityId)).first();
      if (!activity) {
        return inertia.render('errors/404', { message: 'Activity not found for this user' });
      }

      return inertia.render('activity/show', { activity });
    } catch (error) {
      console.error('Error fetching activity:', error);
      return inertia.render('errors/500', { message: 'Failed to fetch activity' });
    }
  }

  public async edit({ auth, request, response, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const activityId = request.param('id');
      if (!activityId || isNaN(Number(activityId))) {
        return inertia.render('errors/400', { message: 'Valid activity ID is required in the URL' });
      }

      const activity = await user.related('activities').query().where('id', Number(activityId)).first();
      if (!activity) {
        return inertia.render('errors/404', { message: 'Activity not found for this user' });
      }

      return inertia.render('activity/edit', { activity });
    } catch (error) {
      console.error('Error loading edit form:', error);
      return inertia.render('errors/500', { message: 'Failed to load edit form' });
    }
  }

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

      const activity = await user.related('activities').query().where('id', Number(activityId)).first();
      if (!activity) {
        session.flash('error', 'Activity not found for this user');
        return response.redirect('/activity');
      }

      const payload = await request.validateUsing(updateActivityValidator);

      await activity.merge({
        category: payload.category ?? activity.category,
        details: payload.details ?? activity.details,
        meta: payload.meta ?? activity.meta,
        dietId: payload.dietId ?? activity.dietId,
        challengeId: payload.challengeId ?? activity.challengeId,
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

      const activity = await user.related('activities').query().where('id', Number(activityId)).first();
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

  public async dailySummary({ auth, request, response, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return response.redirect('/login');
      }

      const date = request.input('date', new Date().toISOString().split('T')[0]);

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
      return inertia.render('errors/500', { message: 'Failed to fetch daily summary' });
    }
  }
}
