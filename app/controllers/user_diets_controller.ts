import Diet from '#models/diet'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class UserDietsController {
  async index({ request, response, params }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const dietQuery = Diet.filter(filters).where('userId', params.user_id)

    const diets = await dietQuery.orderBy(sort, order).paginate(per, page)

    return response.json(diets)
  }

  async store({ request, response, params }: HttpContext) {
    const { dietIds, alleryIds } = request.all()

    const user = await User.findOrFail(params.user_id)

    await user.related('diets').attach(dietIds)

    return response.json(user)
  }

  async update({ response, params }: HttpContext) {
    const user = await User.findOrFail(params.user_id)

    await user.related('diets').sync(params.id)

    return response.json(user)
  }

  async destroy({ params, response }: HttpContext) {
    const user = await User.findOrFail(params.user_id)

    await user.related('diets').detach(params.id)

    return response.json({ message: 'Diet deleted successfully' })
  }
}
