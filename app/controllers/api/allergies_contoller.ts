import Allergy from '#models/allergy';
import { createAllergyValidator, updateAllergyValidator } from '#validators/allergy';
import type { HttpContext } from '@adonisjs/core/http';

export default class AllergiesController {
  /**
  * @index
  *
  * @summary Get all allergies
  * @description Get all allergies for the user
  *
  * @paramQuery page {number} - Page number
  * @paramQuery per {number} - Number of allergies per page
  * @paramQuery sort - Sort by createdAt or updatedAt
  * @paramQuery order - Order by asc or desc
  *
  * @responseBody 200 - <Allergy>.paginated()
  **/
  async index({ request, response }: HttpContext) {
    const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs();
    const allergyQuery = Allergy.filter(filters);
    const allergies = await allergyQuery.orderBy(sort, order).paginate(page, per);
    return response.json({ allergies });
  }

  /**
  * @store
  *
  * @summary Store allergy
  * @description Create a new allergy for the user
  *
  * @requestBody {"name": "", "details": "", "foodAllergiesIntolerances": [""]}
  * @responseBody 200 - <Allergy>
  */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createAllergyValidator);

    // Assuming the model expects a single value for foodAllergiesIntolerances
    const selectedAllergy = payload.foodAllergiesIntolerances[0];

    const allergy = await Allergy.create({ ...payload, foodAllergiesIntolerances: selectedAllergy });
    return response.status(201).json(allergy);
  }

  /**
  * @show
  *
  * @summary Get allergy
  * @description Get a single allergy for the user
  *
  * @paramPath id - Allergy id
  *
  * @responseBody 200 - <Allergy>
  */
  async show({ params, response }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id);
    return response.json(allergy);
  }

  /**
  * @update
  *
  * @summary Update allergy
  * @description Update an existing allergy for the user
  *
  * @paramPath id - Allergy id
  *
  * @requestBody {"name": "", "details": "", "foodAllergiesIntolerances": [""]}
  * @responseBody 200 - <Allergy>
  */
  async update({ request, response, params }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id);
    const payload = await request.validateUsing(updateAllergyValidator);

    // Assuming the model expects a single value for foodAllergiesIntolerances
    const selectedAllergy = payload.foodAllergiesIntolerances?.[0];

    await allergy.merge({ ...payload, foodAllergiesIntolerances: selectedAllergy }).save();
    return response.json(allergy);
  }

  /**
  * @destroy
  *
  * @summary Delete allergy
  * @description Delete an existing allergy for the user
  *
  * @paramPath id - Allergy id
  *
  * @responseBody 200 - { message: 'Allergy deleted successfully' }
  */
  async destroy({ params, response }: HttpContext) {
    const allergy = await Allergy.findOrFail(params.id);
    await allergy.delete();
    return response.json({ message: 'Allergy deleted successfully' });
  }
}
