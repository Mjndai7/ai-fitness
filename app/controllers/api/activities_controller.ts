import Activity from '#models/activity';
import type { HttpContext } from '@adonisjs/core/http';

export default class ActivitiesController {
  /**
   * @index
   *
   * @summary Get all activities
   * @description Get all activities for the user
   *
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of activities per page
   * @paramQuery sort - Sort by createdAt or updatedAt
   * @paramQuery order - Order by asc or desc
   *
   * @responseBody 200 - <Activity>.paginated()
   **/
  async index({ request, response }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();

    const activityQuery = Activity.filter(filters);

    const activities = await activityQuery.orderBy(sort, order).paginate(page, per);

    return response.json({ activities });
  }

  /**
   * @dailySummary
   *
   * @summary Get daily summary
   * @description Get a daily summary of activities for the user
   *
   * @paramQuery user_id {number} - User ID
   * @paramQuery date {string} - Date in YYYY-MM-DD format
   *
   * @responseBody 200 - Summary of activities
   **/
  async dailySummary({ request, response }: HttpContext) {
    const userId = request.input('user_id');
    const date = request.input('date', new Date().toISOString().split('T')[0]); // Default to today

    const activities = await Activity.query()
      .where('user_id', userId)
      .andWhereRaw('DATE(created_at) = ?', [date])
      .preload('diet')
      .preload('challenge');

    const summary = activities.map((activity) => {
      return {
        id: activity.id,
        category: activity.category,
        details: activity.details,
        diet: activity.diet ? activity.diet.name : null,
        challenge: activity.challenge ? activity.challenge.name : null,
        meta: activity.meta,
      };
    });

    return response.json({ summary });
  }

  /**
   * @create
   *
   * @summary Create activity
   * @description Create a new activity for the user
   *
   * @requestBody {"userId": "", "category": "", "details": "", "meta": {}}
   * @responseBody 200 - <Activity>
   */
  async create({ response }: HttpContext) {
    return response.json({ message: 'Create activity endpoint' });
  }

  /**
   * @store
   *
   * @summary Create activity
   * @description Create a new activity for the user
   *
   * @requestBody {"userId": "", "category": "", "details": "", "meta": {}}
   * @responseBody 200 - <Activity>
   */
  async store({ request, response }: HttpContext) {
    const { userId, category, details, meta } = request.only(['userId', 'category', 'details', 'meta']);

    const activity = await Activity.create({ userId, category, details, meta });

    return response.json({ activity });
  }

  /**
   * @show
   *
   * @summary Get activity
   * @description Get a single activity for the user
   *
   * @paramPath id - Activity id
   *
   * @responseBody 200 - <Activity>
   */
  async show({ params, response }: HttpContext) {
    const activity = await Activity.findOrFail(params.id);

    return response.json({ activity });
  }

  /**
   * @edit
   *
   * @summary Edit activity
   * @description Edit an existing activity for the user
   *
   * @paramPath id - Activity id
   *
   * @requestBody {"userId": "", "category": "", "details": "", "meta": {}}
   * @responseBody 200 - <Activity>
   */
  async edit({ params, response }: HttpContext) {
    const activity = await Activity.findOrFail(params.id);

    return response.json({ activity });
  }

  /**
   * @update
   *
   * @summary Update activity
   * @description Update an existing activity for the user
   *
   * @paramPath id - Activity id
   *
   * @requestBody {"userId": "", "category": "", "details": "", "meta": {}}
   * @responseBody 200 - <Activity>
   */
  async update({ request, response, params }: HttpContext) {
    const { userId, category, details, meta } = request.only(['userId', 'category', 'details', 'meta']);

    const activity = await Activity.findOrFail(params.id);

    await activity.merge({ userId, category, details, meta }).save();

    return response.json({ activity });
  }

  /**
   * @destroy
   *
   * @summary Delete activity
   * @description Delete an existing activity for the user
   *
   * @paramPath id - Activity id
   *
   * @responseBody 200 - <Activity>
   */
  async destroy({ params, response }: HttpContext) {
    const activity = await Activity.findOrFail(params.id);

    await activity.delete();

    return response.json({ message: 'Activity deleted successfully' });
  }
}
