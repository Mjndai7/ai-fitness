import type { HttpContext } from '@adonisjs/core/http'
import Diet from '#models/diet'
import User from '#models/user'
import { dietValidator, updateDietValidator } from '#validators/diet'
import { DateTime } from 'luxon'

export default class DietsController {
  public async index({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs()
      const diets = await user
        .related('diets')
        .query()
        .orderBy(sort, order)
        .paginate(page, per)

      return response.json({
        status: 'success',
        data: diets,
      })
    } catch (error) {
      console.error('Error fetching diets:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch diets',
        error: error.message,
      })
    }
  }

  public async store({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const payload = await request.validateUsing(dietValidator)
      
      let dayInstance: DateTime | null = null
      if (payload.day) {
        dayInstance = DateTime.fromFormat(payload.day, 'yyyy-MM-dd')
        if (!dayInstance.isValid) {
          return response.status(400).json({
            status: 'error',
            message: 'Invalid date format for day. Use YYYY-MM-DD',
          })
        }
        dayInstance = dayInstance.startOf('day')
      }

      const diet = await Diet.create({
        name: payload.name || null,
        details: payload.details || null,
        mealType: payload.mealType || null,
        day: dayInstance,
        calories: payload.calories || null,
        fats: payload.fats || null,
        proteins: payload.proteins || null,
        carbs: payload.carbs || null,
        nutritionChallenge: payload.nutritionChallenge || null,
        dietaryPreference: payload.dietaryPreference || null,
        waterIntake: payload.waterIntake || null,
      })

      await user.related('diets').attach([diet.id])

      return response.status(201).json({
        status: 'success',
        data: diet,
        message: 'Diet added successfully',
      })
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      console.error('Error adding diet:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to add diet',
        error: error.message,
      })
    }
  }

  public async show({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const dietId = request.param('id')
      if (!dietId || isNaN(Number(dietId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid diet ID is required in the URL',
        })
      }

      const diet = await user
        .related('diets')
        .query()
        .where('diets.id', Number(dietId)) // Qualified with table name
        .first()

      if (!diet) {
        return response.status(404).json({
          status: 'error',
          message: 'Diet not found for this user',
        })
      }

      return response.json({
        status: 'success',
        data: diet,
      })
    } catch (error) {
      console.error('Error fetching diet:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch diet',
        error: error.message,
      })
    }
  }

  public async update({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const dietId = request.param('id')
      if (!dietId || isNaN(Number(dietId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid diet ID is required in the URL',
        })
      }

      const diet = await user
        .related('diets')
        .query()
        .where('diets.id', Number(dietId)) // Qualified with table name
        .first()

      if (!diet) {
        return response.status(404).json({
          status: 'error',
          message: 'Diet not found for this user',
        })
      }

      const payload = await request.validateUsing(updateDietValidator)

      let dayInstance: DateTime | null = diet.day
      if (payload.day) {
        dayInstance = DateTime.fromFormat(payload.day, 'yyyy-MM-dd')
        if (!dayInstance.isValid) {
          return response.status(400).json({
            status: 'error',
            message: 'Invalid date format for day. Use YYYY-MM-DD',
          })
        }
        dayInstance = dayInstance.startOf('day')
      }

      const updatedDiet = await diet
        .merge({
          name: payload.name || diet.name,
          details: payload.details || diet.details,
          mealType: payload.mealType || diet.mealType,
          day: dayInstance,
          calories: payload.calories || diet.calories,
          fats: payload.fats || diet.fats,
          proteins: payload.proteins || diet.proteins,
          carbs: payload.carbs || diet.carbs,
          nutritionChallenge: payload.nutritionChallenge || diet.nutritionChallenge,
          dietaryPreference: payload.dietaryPreference || diet.dietaryPreference,
          waterIntake: payload.waterIntake || diet.waterIntake,
        })
        .save()

      return response.json({
        status: 'success',
        data: updatedDiet,
        message: 'Diet updated successfully',
      })
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      console.error('Error updating diet:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update diet',
        error: error.message,
      })
    }
  }

  public async destroy({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user as User | undefined; // Explicitly type user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const dietId = request.param('id')
      if (!dietId || isNaN(Number(dietId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid diet ID is required in the URL',
        })
      }

      const diet = await user
        .related('diets')
        .query()
        .where('diets.id', Number(dietId)) // Qualified with table name
        .first()

      if (!diet) {
        return response.status(404).json({
          status: 'error',
          message: 'Diet not found for this user',
        })
      }

      await user.related('diets' as const).detach([diet.id])

      return response.json({
        status: 'success',
        message: 'Diet removed successfully',
      })
    } catch (error) {
      console.error('Error removing diet:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to remove diet',
        error: error.message,
      })
    }
  }
}