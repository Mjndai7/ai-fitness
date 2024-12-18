import User from '#models/user'
import Goal from '#models/goal'
import { HttpContext } from '@adonisjs/core/http'

export default class UserGoalsController {
  
  /**
   * @index
   *
   * @summary Get all goals for a specific user
   * @description Retrieve a paginated list of goals associated with a specific user.
   *
   * @paramPath user_id - The unique identifier of the user
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of goals per page
   * @paramQuery sort - Sort by createdAt or updatedAt
   * @paramQuery order - Order by asc or desc
   *
   * @responseBody 200 - Paginated list of user-specific goals
   */
  public async index({ request, response, params }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs()

    // Fetch the user and load the related goals, applying pagination, sort, and order.
    const user = await User.findOrFail(params.user_id)
    const goals = await user.related('goals')
      .query()
      .orderBy(sort, order)
      .paginate(page, per)

    return response.json(goals)
  }

  /**
   * @store
   *
   * @summary Associate goals with a user
   * @description Attach selected goals to a specific user after validating they exist.
   *
   * @paramPath user_id - The unique identifier of the user
   * @requestBody {"goalIds": [1, 2, 3]} - List of goal IDs to associate
   *
   * @responseBody 200 - Updated user with associated goals
   */
  public async store({ request, response, params }: HttpContext) {
    const { goalIds } = request.all()

    // Check if goals exist
    const goals = await Goal.query().whereIn('id', goalIds)
    if (goals.length !== goalIds.length) {
      return response.status(404).json({ message: 'Some goals not found' })
    }

    const user = await User.findOrFail(params.user_id)

    await user.related('goals').attach(goalIds)
    await user.load('goals')

    return response.json(user)
  }

  /**
   * @update
   *
   * @summary Update goals associated with a user
   * @description Update the goals associated with a user (syncing them), with validation on goal IDs.
   *
   * @paramPath user_id - The unique identifier of the user
   * @requestBody {"goalIds": [1, 2, 3]} - List of goal IDs to sync
   * @responseBody 200 - Updated user with newly associated goals
   */
  public async update({ request, response, params }: HttpContext) {
    const { goalIds } = request.all()

    // Check if goals exist
    const goals = await Goal.query().whereIn('id', goalIds)
    if (goals.length !== goalIds.length) {
      return response.status(404).json({ message: 'Some goals not found' })
    }

    const user = await User.findOrFail(params.user_id)

    await user.related('goals').sync(goalIds)
    await user.load('goals')

    return response.json(user)
  }

  /**
   * @destroy
   *
   * @summary Detach a goal from a user
   * @description Remove a goal from a user's list of associated goals.
   *
   * @paramPath user_id - The unique identifier of the user
   * @paramPath id - The unique identifier of the goal to detach
   *
   * @responseBody 200 - Success message after detachment
   */
  public async destroy({ params, response }: HttpContext) {
    const user = await User.findOrFail(params.user_id)

    await user.related('goals').detach([params.id])

    return response.json({ message: 'Goal detached successfully' })
  }
}
