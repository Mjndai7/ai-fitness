import Goal from '#models/goal'
import { createGoalValidator, updateGoalValidator } from '#validators/goal'
import type { HttpContext } from '@adonisjs/core/http'

export default class GoalsController {
  /**
   * @index
   *
   * @summary Get all goals
   * @description Get all goals for the user
   *
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of goals per page
   * @paramQuery sort - Sort by createdAt or updatedAt
   * @paramQuery order - Order by asc or desc
   *
   * @responseBody 200 - <Goal>.paginated()
   **/
  async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const goalQuery = Goal.filter(filters)

    const goals = await goalQuery.orderBy(sort, order).paginate(per, page)

    return inertia.render('goals/index', {
      goals,
    })
  }

  /**
   * @store
   *
   * @summary Store goal
   * @description Create a new goal for the user
   *
   * @requestBody {"name": "", "details": "", "image": "", "meta": {}}
   * @responseBody 200 - <Goal>
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createGoalValidator)

    const goal = await Goal.create(payload)

    return response.json(goal)
  }

  /**
   * @show
   *
   * @summary Get goal
   * @description Get a single goal for the user
   *
   * @paramPath id - Goal id
   *
   * @responseBody 200 - <Goal>
   */
  async show({ params, response }: HttpContext) {
    const goal = await Goal.findOrFail(params.id)

    return response.json(goal)
  }

  /**
   * @update
   *
   * @summary Update goal
   * @description Update an existing goal for the user
   *
   * @paramPath id - Goal id
   *
   * @requestBody {"name": "", "details": "", "image": "", "meta": {}}
   * @responseBody 200 - <Goal>
   */
  async update({ request, response, params }: HttpContext) {
    const goal = await Goal.findOrFail(params.id)
    const payload = await request.validateUsing(updateGoalValidator)

    await goal.merge(payload).save()

    return response.json(goal)
  }

  /**
   * @destroy
   *
   * @summary Delete goal
   * @description Delete an existing goal for the user
   *
   * @paramPath id - Goal id
   *
   * @responseBody 200 - <Goal>
   */
  async destroy({ params, response }: HttpContext) {
    const goal = await Goal.findOrFail(params.id)

    await goal.delete()

    return response.json({ message: 'Goal deleted successfully' })
  }
}
