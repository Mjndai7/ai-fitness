import Allergy from '#models/allergy'
import { createAllergyValidator, updateAllergyValidator } from '#validators/allergy'
import type { HttpContext } from '@adonisjs/core/http'

export default class AllergiesInertiaController {
  public async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()
    const allergyQuery = Allergy.filter(filters)
    const allergies = await allergyQuery.orderBy(sort, order).paginate(page, per)

    return inertia.render('allergies/index', { allergies })
  }

  public async show({ params, inertia }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id)
    return inertia.render('allergies/show', { allergy })
  }

  public async create({ inertia }: HttpContext) {
    return inertia.render('allergies/create')
  }

  public async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createAllergyValidator)

    // Assuming the model expects a single value for foodAllergiesIntolerances
    const selectedAllergy = payload.foodAllergiesIntolerances[0]

    await Allergy.create({ ...payload, foodAllergiesIntolerances: selectedAllergy })

    return response.redirect().toRoute('allergies.index')
  }

  public async edit({ params, inertia }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id)
    return inertia.render('allergies/edit', { allergy })
  }

  public async update({ request, response, params }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id)
    const payload = await request.validateUsing(updateAllergyValidator)

    // Assuming the model expects a single value for foodAllergiesIntolerances
    const selectedAllergy = payload.foodAllergiesIntolerances?.[0]

    await allergy.merge({ ...payload, foodAllergiesIntolerances: selectedAllergy }).save()

    return response.redirect().toRoute('allergies.index')
  }

  public async destroy({ params, response }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id)
    await allergy.delete()

    return response.redirect().toRoute('allergies.index')
  }
}
