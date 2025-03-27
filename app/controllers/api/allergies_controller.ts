import type { HttpContext } from '@adonisjs/core/http';
import Allergy from '#models/allergy';
import User from '#models/user'; // Ensure this import is present
import { createAllergyValidator, updateAllergyValidator } from '#validators/allergy';

export default class AllergiesController {
  public async index({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
      const allergies = await user
        .related('allergies')
        .query()
        .orderBy(sort, order)
        .paginate(page, per);

      console.log(`Fetched allergies for user ${user.id}:`, allergies.toJSON());

      return response.json({
        status: 'success',
        data: allergies,
      });
    } catch (error) {
      console.error('Error fetching allergies:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch allergies',
        error: error.message,
      });
    }
  }

  public async store({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const payload = await request.validateUsing(createAllergyValidator);
      const allergyType = payload.foodAllergiesIntolerances;

      let allergy = await Allergy.findBy('foodAllergiesIntolerances', allergyType);
      if (!allergy) {
        allergy = await Allergy.create({ foodAllergiesIntolerances: allergyType });
      }

      const alreadyAssociated = await user
        .related('allergies')
        .query()
        .where('foodAllergiesIntolerances', allergyType)
        .first();

      if (alreadyAssociated) {
        return response.status(400).json({
          status: 'error',
          message: 'This allergy is already associated with your account',
        });
      }

      await user.related('allergies').attach([allergy.id]);

      return response.status(201).json({
        status: 'success',
        data: allergy,
        message: 'Allergy added successfully',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error adding allergy:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to add allergy',
        error: error.message,
      });
    }
  }

  public async show({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const allergyName = request.param('allergyName');
      if (!allergyName) {
        return response.status(400).json({
          status: 'error',
          message: 'Allergy name is required',
        });
      }

      const allergy = await user
        .related('allergies')
        .query()
        .where('foodAllergiesIntolerances', allergyName)
        .first();

      if (!allergy) {
        return response.status(404).json({
          status: 'error',
          message: 'Allergy not found for this user',
        });
      }

      return response.json({
        status: 'success',
        data: allergy,
      });
    } catch (error) {
      console.error('Error fetching allergy:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch allergy',
        error: error.message,
      });
    }
  }

  public async update({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const allergyName = request.param('allergyName');
      if (!allergyName) {
        return response.status(400).json({
          status: 'error',
          message: 'Allergy name is required',
        });
      }

      const allergy = await user
        .related('allergies')
        .query()
        .where('foodAllergiesIntolerances', allergyName)
        .first();

      if (!allergy) {
        return response.status(404).json({
          status: 'error',
          message: 'Allergy not found for this user',
        });
      }

      const payload = await request.validateUsing(updateAllergyValidator);
      const newAllergyType = payload.foodAllergiesIntolerances;

      if (newAllergyType !== allergy.foodAllergiesIntolerances) {
        let newAllergy = await Allergy.findBy('foodAllergiesIntolerances', newAllergyType);
        if (!newAllergy) {
          newAllergy = await Allergy.create({ foodAllergiesIntolerances: newAllergyType });
        }

        await user.related('allergies').detach([allergy.id]);
        await user.related('allergies').attach([newAllergy.id]);

        return response.json({
          status: 'success',
          data: newAllergy,
          message: 'Allergy updated successfully',
        });
      }

      return response.json({
        status: 'success',
        data: allergy,
        message: 'No changes made to allergy',
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        });
      }
      console.error('Error updating allergy:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update allergy',
        error: error.message,
      });
    }
  }

  public async destroy({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        });
      }

      const allergyName = request.param('allergyName');
      if (!allergyName) {
        return response.status(400).json({
          status: 'error',
          message: 'Allergy name is required',
        });
      }

      const allergy = await user
        .related('allergies')
        .query()
        .where('foodAllergiesIntolerances', allergyName)
        .first();

      if (!allergy) {
        return response.status(404).json({
          status: 'error',
          message: 'Allergy not found for this user',
        });
      }

      await user.related('allergies').detach([allergy.id]);

      return response.json({
        status: 'success',
        message: 'Allergy removed successfully',
      });
    } catch (error) {
      console.error('Error removing allergy:', error);
      return response.status(500).json({
        status: 'error',
        message: 'Failed to remove allergy',
        error: error.message,
      });
    }
  }
}