import Allergy from '#models/allergy'
import { createAllergyValidator, updateAllergyValidator } from '#validators/allergy'
import type { HttpContext } from '@adonisjs/core/http'

export default class AllergiesController {
  async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const allergyQuery = Allergy.filter(filters)

    const allergies = await allergyQuery.orderBy(sort, order).paginate(per, page)

    return inertia.render('allergies/index', {
      allergies,
    })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createAllergyValidator)

    const allergy = await Allergy.create(payload)

    return response.json(allergy)
  }

  async show({ params, response }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id)

    return response.json(allergy)
  }

  async update({ request, response, params }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id)
    const payload = await request.validateUsing(updateAllergyValidator)

    await allergy.merge(payload).save()

    return response.json(allergy)
  }

  async destroy({ params, response }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id)

    await allergy.delete()

    return response.json({ message: 'Allergy deleted successfully' })
  }
}
