import User from '#models/user'
import { createUserValidator, updateUserValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class UsersController {
  async index({ request, response }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const userQuery = User.filter(filters).preload('profile')

    const users = await userQuery.orderBy(sort, order).paginate(per, page)

    return response.json(users)
  }

  async store({ request, response }: HttpContext) {
    const { dietIds, alleryIds } = request.all()
    const payload = await request.validateUsing(createUserValidator)

    const user = await User.create({
      ...payload,
      dob: DateTime.fromFormat(payload.dob, 'dd/MM/yyyy'),
    })

    await user.related('diets').attach(dietIds)
    await user.related('allergies').attach(alleryIds)

    return response.json(user)
  }

  async show({ params, response }: HttpContext) {
    const user = await User.findOrFail(params.id)

    return response.json(user)
  }

  async update({ request, response, params }: HttpContext) {
    const user = await User.findOrFail(params.id)
    const payload = await request.validateUsing(updateUserValidator)

    await user.merge(payload).save()

    return response.json(user)
  }

  async destroy({ params, response }: HttpContext) {
    const user = await User.findOrFail(params.id)

    await user.delete()

    return response.json({ message: 'User deleted successfully' })
  }
}
