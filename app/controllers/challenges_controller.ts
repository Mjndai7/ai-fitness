import Challenge from '#models/challenge'
import { createChallengeValidator, updateChallengeValidator } from '#validators/challenge'
import type { HttpContext } from '@adonisjs/core/http'

export default class ChallengesController {
  /**
   * @index
   *
   * @summary Get all challenges
   * @description Get all challenges for the user
   *
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of challenges per page
   * @paramQuery sort - Sort by createdAt or updatedAt
   * @paramQuery order - Order by asc or desc
   *
   * @responseBody 200 - <Challenge>.paginated()
   **/
  async index({ request, inertia }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()

    const challengeQuery = Challenge.filter(filters)

    const challenges = await challengeQuery.orderBy(sort, order).paginate(per, page)

    return inertia.render('challenges/index', {
      challenges,
    })
  }

  /**
   * @store
   *
   * @summary Store challenge
   * @description Create a new challenge for the user
   *
   * @requestBody {"name": "", "details": "", "meta": {}}
   * @responseBody 200 - <Challenge>
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createChallengeValidator)

    const challenge = await Challenge.create(payload)

    return response.json(challenge)
  }

  /**
   * @show
   *
   * @summary Get challenge
   * @description Get a single challenge for the user
   *
   * @paramPath id - Challenge id
   *
   * @responseBody 200 - <Challenge>
   */
  async show({ params, response }: HttpContext) {
    const challenge = await Challenge.findOrFail(params.id)

    return response.json(challenge)
  }

  /**
   * @update
   *
   * @summary Update challenge
   * @description Update an existing challenge for the user
   *
   * @paramPath id - Challenge id
   *
   * @requestBody {"name": "", "details": "", "meta": {}}
   * @responseBody 200 - <Challenge>
   */
  async update({ request, response, params }: HttpContext) {
    const challenge = await Challenge.findOrFail(params.id)
    const payload = await request.validateUsing(updateChallengeValidator)

    await challenge.merge(payload).save()

    return response.json(challenge)
  }

  /**
   * @destroy
   *
   * @summary Delete challenge
   * @description Delete an existing challenge for the user
   *
   * @paramPath id - Challenge id
   *
   * @responseBody 200 - <Challenge>
   */
  async destroy({ params, response }: HttpContext) {
    const challenge = await Challenge.findOrFail(params.id)

    await challenge.delete()

    return response.json({ message: 'Challenge deleted successfully' })
  }
}
