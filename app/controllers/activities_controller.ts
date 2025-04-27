import type { HttpContext } from '@adonisjs/core/http';
import Activity from '#models/activity';
import User from '#models/user';
import { createActivityValidator, updateActivityValidator } from '#validators/activity';
import Diet from '#models/diet';
import Challenge from '#models/challenge';
import { DateTime } from 'luxon'
import db from '@adonisjs/lucid/services/db'

export default class ActivitiesController {
    public async index({ auth, request, inertia }: HttpContext) {
    const user = await auth.authenticate()

    // — Pagination / sorting for the table —
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs()
    const activities = await user
      .related('activities')
      .query()
      .orderBy(sort, order)
      .paginate(page, per)

    // — Dashboard Totals & Averages —
    const today = DateTime.local().toISODate()
    const weekAgo = DateTime.local().minus({ days: 6 }).toISODate()

    const [{ count: allTimeCount }] = await Activity.query()
      .where('user_id', user.id)
      .count('* as count')
    const [{ count: todayCount }] = await Activity.query()
      .where('user_id', user.id)
      .whereRaw('DATE(created_at) = ?', [today])
      .count('* as count')
   
    const [{ count: weekCount }] = await Activity.query()
      .where('user_id', user.id)
      .whereRaw('DATE(created_at) >= ?', [weekAgo])
      .count('* as count')
    const averageDaily = Number(weekCount) / 7

    const durationResult = await db.rawQuery(
      `SELECT SUM((meta->>'durationMinutes')::int) AS total FROM activities WHERE user_id = ?`,
      [user.id]
    );

      const totalDuration = durationResult.rows[0].total || 0;

    // — Breakdowns —
    const byCategory = await Activity.query()
      .where('user_id', user.id)
      .select('category')
      .count('* as total')
      .groupBy('category')

    const byDiet = await Activity.query()
      .where('user_id', user.id)
      .preload('diet')
      .select('diet_id')
      .count('* as total')
      .groupBy('diet_id')

    const byChallenge = await Activity.query()
      .where('user_id', user.id)
      .preload('challenge')
      .select('challenge_id')
      .count('* as total')
      .groupBy('challenge_id')

    // — Last Activity —
    const lastActivity = await Activity.query()
      .where('user_id', user.id)
      .orderBy('created_at', 'desc')
      .first()

    return inertia.render('activity/index', {
      activities, 
      stats: {
          totalDuration,
        },
      // dashboard props
      dashboard: {
        totals: {
          allTime: Number(allTimeCount),
          today: Number(todayCount),
          weekAvg: averageDaily.toFixed(1),
        },
        duration: {
          allTime: Number(totalDuration) || 0,
        },
        breakdowns: {
          byCategory,
          byDiet: byDiet.map((b) => ({ name: b.diet?.name ?? 'Unknown', total: Number(b.total) })),
          byChallenge: byChallenge.map((b) => ({ name: b.challenge?.name ?? 'Unknown', total: Number(b.total) })),
        },
        lastActivity,
      },
    })
  }

  public async create({ auth, response, inertia }: HttpContext) {
  const user = await auth.user;
  if (!user) {
    return response.redirect('/login');
  }

  const diets = await Diet.all();
  const challenges = await Challenge.all();

  return inertia.render('activity/create', {
    diets: diets.map((diet) => diet.serialize()),
    challenges: challenges.map((challenge) => challenge.serialize()),
  });
}

 public async store({ request, auth, response }: HttpContext) {
  const user = auth.user!;
  const payload = request.only(['category', 'details', 'meta', 'dietId', 'challengeId']);

  const activity = await Activity.create({
    ...payload,
    userId: user.id, // ✅ explicitly set userId
  });

  return response.redirect().toRoute('activity.index');
}


public async show({ auth, request, response, inertia }: HttpContext) {
  try {
    const user = auth.user;
    if (!user) {
      return response.redirect('/login');
    }

    const activityId = request.param('id');
    if (!activityId || isNaN(Number(activityId))) {
      return inertia.render('errors/400', { message: 'Valid activity ID is required in the URL' });
    }

    const activity = await Activity.query()
      .where('id', activityId)
      .andWhere('userId', user.id)
      .first();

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
