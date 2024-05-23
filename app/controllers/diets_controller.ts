import Diet from '#models/diet'
import { createDietValidator, updateDietValidator } from '#validators/diet'
import type { HttpContext } from '@adonisjs/core/http'

export default class DietsController {
  async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const dietQuery = Diet.filter(filters)

    const diets = await dietQuery.orderBy(sort, order).paginate(per, page)

    return inertia.render('diets/index', {
      diets,
    })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createDietValidator)

    const diet = await Diet.create(payload)

    return response.json(diet)
  }

  async show({ params, response }: HttpContext) {
    const diet = await Diet.findOrFail(params.id)

    return response.json(diet)
  }

  async update({ request, response, params }: HttpContext) {
    const diet = await Diet.findOrFail(params.id)
    const payload = await request.validateUsing(updateDietValidator)

    await diet.merge(payload).save()

    return response.json(diet)
  }

  async destroy({ params, response }: HttpContext) {
    const diet = await Diet.findOrFail(params.id)

    await diet.delete()

    return response.json({ message: 'Diet deleted successfully' })
  }
}
