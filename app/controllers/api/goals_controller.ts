import type { HttpContext } from '@adonisjs/core/http'
import Goal from '#models/goal'
import User from '#models/user'
import { createGoalValidator, updateGoalValidator } from '#validators/goal'

export default class GoalsController {
  public async index({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()
      let goalsQuery = user.related('goals').query()
      
      goalsQuery = Goal.filter(filters)
      const goals = await goalsQuery.orderBy(sort, order).paginate(page, per)

      return response.json({
        status: 'success',
        data: goals,
      })
    } catch (error) {
      console.error('Error fetching goals:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch goals',
        error: error.message,
      })
    }
  }

  public async store({ auth, request, response }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const payload = await request.validateUsing(createGoalValidator)
      console.log('Store Payload:', payload) // Debug log

      const goal = await Goal.create({
        category: payload.category,
        dietId: payload.dietId,
        challengeId: payload.challengeId,
        primaryFocus: payload.primaryFocus,
        targetCaloricIntake: payload.targetCaloricIntake,
        targetCaloricDeficit: payload.targetCaloricDeficit,
        targetReps: payload.targetReps,
        targetDistanceKm: payload.targetDistanceKm,
        timeframeDays: payload.timeframeDays,
      })

      console.log('Created Goal:', goal.toJSON()) // Debug log
      await user.related('goals').attach([goal.id])

      return response.status(201).json({
        status: 'success',
        data: goal,
        message: 'Goal added successfully',
      })
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      console.error('Error adding goal:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to add goal',
        error: error.message,
      })
    }
  }

  public async show({ auth, params, response }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid goal ID is required in the URL',
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      console.log('Fetched Goal:', goal ? goal.toJSON() : 'Not found') // Debug log

      if (!goal) {
        return response.status(404).json({
          status: 'error',
          message: 'Goal not found for this user',
        })
      }

      return response.json({
        status: 'success',
        data: goal,
      })
    } catch (error) {
      console.error('Error fetching goal:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to fetch goal',
        error: error.message,
      })
    }
  }

  public async update({ auth, request, response, params }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid goal ID is required in the URL',
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      if (!goal) {
        return response.status(404).json({
          status: 'error',
          message: 'Goal not found for this user',
        })
      }

      const payload = await request.validateUsing(updateGoalValidator)
      console.log('Update Payload:', payload) // Debug log

      await goal.merge({
        category: payload.category || goal.category,
        dietId: payload.dietId !== undefined ? payload.dietId : goal.dietId,
        challengeId: payload.challengeId !== undefined ? payload.challengeId : goal.challengeId,
        primaryFocus: payload.primaryFocus || goal.primaryFocus,
        targetCaloricIntake: payload.targetCaloricIntake !== undefined ? payload.targetCaloricIntake : goal.targetCaloricIntake,
        targetCaloricDeficit: payload.targetCaloricDeficit !== undefined ? payload.targetCaloricDeficit : goal.targetCaloricDeficit,
        targetReps: payload.targetReps !== undefined ? payload.targetReps : goal.targetReps,
        targetDistanceKm: payload.targetDistanceKm !== undefined ? payload.targetDistanceKm : goal.targetDistanceKm,
        timeframeDays: payload.timeframeDays !== undefined ? payload.timeframeDays : goal.timeframeDays,
      }).save()

      console.log('Updated Goal:', goal.toJSON()) // Debug log

      return response.json({
        status: 'success',
        data: goal,
        message: 'Goal updated successfully',
      })
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return response.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      console.error('Error updating goal:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to update goal',
        error: error.message,
      })
    }
  }

  public async destroy({ auth, params, response }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return response.status(401).json({
          status: 'error',
          message: 'User not authenticated',
        })
      }

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return response.status(400).json({
          status: 'error',
          message: 'Valid goal ID is required in the URL',
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      if (!goal) {
        return response.status(404).json({
          status: 'error',
          message: 'Goal not found for this user',
        })
      }

      await user.related('goals').detach([Number(goalId)])

      return response.json({
        status: 'success',
        message: 'Goal removed successfully',
      })
    } catch (error) {
      console.error('Error removing goal:', error)
      return response.status(500).json({
        status: 'error',
        message: 'Failed to remove goal',
        error: error.message,
      })
    }
  }
}