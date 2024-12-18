import Goal from '#models/goal'
import User from '#models/user'
import { createGoalValidator, updateGoalValidator } from '#validators/goal'
import type { HttpContext } from '@adonisjs/core/http'

export default class GoalsController {
  /**
   * @index
   *
   * @summary Get all goals or user-specific goals
   * @description Retrieve a paginated list of goals, optionally filtered, sorted, and ordered. If a user_id is provided, fetch goals specific to that user.
   *
   * @paramQuery user_id - Optional user ID to filter goals by user
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of goals per page
   * @paramQuery sort - Sort by createdAt or updatedAt
   * @paramQuery order - Order by asc or desc
   *
   * @responseBody 200 - Paginated list of goals
   **/
  public async index({ request, inertia }: HttpContext) {
    const { user_id, page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    let goalsQuery;
    if (user_id) {
      const user = await User.findOrFail(user_id)
      goalsQuery = user.related('goals').query()
    } else {
      goalsQuery = Goal.query()
    }

    goalsQuery = Goal.filter(filters)
    const goals = await goalsQuery.orderBy(sort, order).paginate(page, per)

    return inertia.render('components/Exercise/02/components-fitness-goals', { goals })
  }

  public async store({ request, inertia }: HttpContext) {
    const user_id = request.input('user_id')

    if (user_id) {
      const { goalIds } = request.all()
      const user = await User.findOrFail(user_id)

      await user.related('goals').attach(goalIds)
      await user.load('goals')

      return inertia.render('components/Exercise/02/components-fitness-goals', { user })
    } else {
      const payload = await request.validateUsing(createGoalValidator)
      const goal = await Goal.create(payload)

      return inertia.render('components/Exercise/02/components-fitness-goals', { goal })
    }
  }

  public async show({ params, inertia }: HttpContext) {
    const goal = await Goal.findOrFail(params.id)
    return inertia.render('components/Exercise/02/components-fitness-goals', { goal })
  }

  public async update({ request, inertia, params }: HttpContext) {
    const user_id = request.input('user_id')

    if (user_id) {
      const { goalIds } = request.all()
      const user = await User.findOrFail(user_id)

      await user.related('goals').sync(goalIds)
      await user.load('goals')

      return inertia.render('components/Exercise/02/components-fitness-goals', { user })
    } else {
      const goal = await Goal.findOrFail(params.id)
      const payload = await request.validateUsing(updateGoalValidator)

      await goal.merge(payload).save()
      return inertia.render('components/Exercise/02/components-fitness-goals', { goal })
    }
  }

  public async destroy({ params, request, inertia }: HttpContext) {
    const user_id = request.input('user_id')

    if (user_id) {
      const user = await User.findOrFail(user_id)
      await user.related('goals').detach([params.id])

      return inertia.render('components/Exercise/02/components-fitness-goals', { message: 'Goal detached successfully', user })
    } else {
      const goal = await Goal.findOrFail(params.id)
      await goal.delete()

      return inertia.render('components/Exercise/02/components-fitness-goals', { message: 'Goal deleted successfully' })
    }
  }
}
