import User from '#models/user'
import Challenge from '#models/challenge'
import { HttpContext } from '@adonisjs/core/http'

export default class UserChallengesController {
  /**
   * @index
   *
   * @summary Get all challenges for a specific user
   * @description Fetch all challenges associated with the logged-in user.
   *
   * @paramPath user_id {number} - User ID
   * @paramQuery page {number} - Page number
   * @paramQuery per {number} - Number of challenges per page
   * @paramQuery sort {string} - Sort by createdAt or updatedAt
   * @paramQuery order {string} - Order by asc or desc
   *
   * @responseBody 200 - <Challenge>.paginated()
   */
  async index({ params, request, response }: HttpContext) {
    const { user_id } = params
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs()

    const user = await User.findOrFail(user_id)
    
    // Fetch challenges associated with the user
    const challenges = await user.related('challenges')
      .query()
      .orderBy(sort, order)
      .paginate(page, per)

    return response.json(challenges)
  }

  /**
   * @store
   *
   * @summary Add challenge to user
   * @description Associate a challenge with a user.
   *
   * @paramPath user_id {number} - User ID
   * @paramBody {challenge_id: number} - Challenge ID to be added
   * @responseBody 200 - <Challenge>
   */
  async store({ params, request, response }: HttpContext) {
    const { user_id } = params
    const { challenge_id } = request.only(['challenge_id'])

    const user = await User.findOrFail(user_id)
    const challenge = await Challenge.findOrFail(challenge_id)

    // Associate the challenge with the user
    await user.related('challenges').attach([challenge.id])

    return response.json({ message: 'Challenge added to user successfully' })
  }

  /**
   * @destroy
   *
   * @summary Remove challenge from user
   * @description Disassociate a challenge from the user.
   *
   * @paramPath user_id {number} - User ID
   * @paramPath challenge_id {number} - Challenge ID
   * @responseBody 200 - { message: string }
   */
  async destroy({ params, response }: HttpContext) {
    const { user_id, challenge_id } = params

    const user = await User.findOrFail(user_id)
    const challenge = await Challenge.findOrFail(challenge_id)

    // Disassociate the challenge from the user
    await user.related('challenges').detach([challenge.id])

    return response.json({ message: 'Challenge removed from user successfully' })
  }
}
