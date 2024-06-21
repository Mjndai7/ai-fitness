import Activity from '#models/activity'
import type { HttpContext } from '@adonisjs/core/http'

export default class ActivitiesController {
  /**
   * @index
   *
   * @summary Get all activities
   * @description Get all activities for the user
   *
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of activities per page
   * @paramQuery sort {string} - Sort by createdAt or updatedAt
   * @paramQuery order {string} - Order by asc or desc
   *
   * @responseBody 200 <Activity>.paginated()
   **/
  async index({ request, response }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const activityQuery = Activity.filter(filters)

    const activities = await activityQuery.orderBy(sort, order).paginate(per, page)

    return response.json(activities)
  }

  /**
   * @store
   *
   * @summary Create activity
   * @description Create a new activity for the user
   *
   * @requestBody {"userId": "", "category": "", "details": "", "meta": {}}
   * @responseBody 200 <Activity>
   */
  async store({ request, response }: HttpContext) {
    const { userId, category, details, meta } = request.only([
      'userId',
      'category',
      'details',
      'meta',
    ])

    const activity = await Activity.create({ userId, category, details, meta })

    return response.json(activity)
  }

  /**
   * @show
   *
   * @summary Get activity
   * @description Get a single activity for the user
   *
   * @param {number} id - Activity id
   *
   * @responseBody 200 <Activity>
   */
  async show({ params, response }: HttpContext) {
    const activity = await Activity.findOrFail(params.id)

    return response.json(activity)
  }

  /**
   * @update
   *
   * @summary Update activity
   * @description Update an existing activity for the user
   *
   * @param {number} id - Activity id
   *
   * @requestBody {"userId": "", "category": "", "details": "", "meta": {}}
   * @responseBody 200 <Activity>
   */
  async update({ request, response, params }: HttpContext) {
    const { userId, category, details, meta } = request.only([
      'userId',
      'category',
      'details',
      'meta',
    ])

    const activity = await Activity.findOrFail(params.id)

    await activity.merge({ userId, category, details, meta }).save()

    return response.json(activity)
  }

  /**
   * @destroy
   *
   * @summary Delete activity
   * @description Delete an existing activity for the user
   *
   * @param {number} id - Activity id
   *
   * @responseBody 200 <Activity>
   */
  async destroy({ params, response }: HttpContext) {
    const activity = await Activity.findOrFail(params.id)

    await activity.delete()

    return response.json({ message: 'Activity deleted successfully' })
  }
}
