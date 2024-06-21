import Plan from '#models/plan'
import { createPlanValidator, updatePlanValidator } from '#validators/plan'
import type { HttpContext } from '@adonisjs/core/http'

export default class PlansController {
  /**
   * @index
   *
   * @summary Get all plans
   * @description Get all plans for the user
   *
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of plans per page
   * @paramQuery sort - Sort by createdAt or updatedAt
   * @paramQuery order - Order by asc or desc
   *
   * @responseBody 200 - <Plan>.paginated()
   **/
  async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const planQuery = Plan.filter(filters)

    const plans = await planQuery.orderBy(sort, order).paginate(per, page)

    return inertia.render('plans/index', {
      plans,
    })
  }

  /**
   * @store
   *
   * @summary Store plan
   * @description Create a new plan for the user
   *
   * @requestBody {"name": "", "details": "", "image": "", "meta": {}}
   * @responseBody 200 - <Plan>
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createPlanValidator)

    const plan = await Plan.create(payload)

    return response.json(plan)
  }

  /**
   * @show
   *
   * @summary Get plan
   * @description Get a single plan for the user
   *
   * @paramPath id - Plan id
   *
   * @responseBody 200 - <Plan>
   */
  async show({ params, response }: HttpContext) {
    const plan = await Plan.findOrFail(params.id)

    return response.json(plan)
  }

  /**
   * @update
   *
   * @summary Update plan
   * @description Update an existing plan for the user
   *
   * @paramPath id - Plan id
   *
   * @requestBody {"name": "", "details": "", "image": "", "meta": {}}
   * @responseBody 200 - <Plan>
   */
  async update({ request, response, params }: HttpContext) {
    const plan = await Plan.findOrFail(params.id)
    const payload = await request.validateUsing(updatePlanValidator)

    await plan.merge(payload).save()

    return response.json(plan)
  }

  /**
   * @destroy
   *
   * @summary Delete plan
   * @description Delete an existing plan for the user
   *
   * @paramPath id - Plan id
   *
   * @responseBody 200 - <Plan>
   */
  async destroy({ params, response }: HttpContext) {
    const plan = await Plan.findOrFail(params.id)

    await plan.delete()

    return response.json({ message: 'Plan deleted successfully' })
  }
}
