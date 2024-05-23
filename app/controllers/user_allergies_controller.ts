import Allergy from '#models/allergy'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class UserAllergiesController {
  async index({ request, response, params }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const allergyQuery = Allergy.filter(filters).where('userId', params.user_id)

    const allergies = await allergyQuery.orderBy(sort, order).paginate(per, page)

    return response.json(allergies)
  }

  async store({ request, response, params }: HttpContext) {
    const { allergyIds } = request.all()

    const user = await User.findOrFail(params.user_id)

    await user.related('allergies').attach(allergyIds)

    return response.json(user)
  }

  async update({ response, params }: HttpContext) {
    const user = await User.findOrFail(params.user_id)

    await user.related('allergies').sync(params.id)

    return response.json(user)
  }

  async destroy({ params, response }: HttpContext) {
    const user = await User.findOrFail(params.user_id)

    await user.related('allergies').detach(params.id)

    return response.json({ message: 'Allergy deleted successfully' })
  }
}
