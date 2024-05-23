import Profile from '#models/profile'
import { createProfileValidator, updateProfileValidator } from '#validators/profile'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfilesController {
  async index({ request, response }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const profileQuery = Profile.filter(filters)

    const profiles = await profileQuery.orderBy(sort, order).paginate(per, page)

    return response.json(profiles)
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createProfileValidator)

    const profile = await Profile.create(payload)

    return response.json(profile)
  }

  async show({ params, response }: HttpContext) {
    const profile = await Profile.findOrFail(params.id)

    return response.json(profile)
  }

  async update({ request, response, params }: HttpContext) {
    const profile = await Profile.findOrFail(params.id)
    const payload = await request.validateUsing(updateProfileValidator)

    await profile.merge(payload).save()

    return response.json(profile)
  }

  async destroy({ params, response }: HttpContext) {
    const profile = await Profile.findOrFail(params.id)

    await profile.delete()

    return response.json({ message: 'Profile deleted successfully' })
  }
}
