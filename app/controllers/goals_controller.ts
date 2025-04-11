import type { HttpContext } from '@adonisjs/core/http'
import Goal from '#models/goal'
import User from '#models/user'
import { createGoalValidator, updateGoalValidator } from '#validators/goal'

export default class GoalsController {
  public async index({ auth, request, inertia }: HttpContext) {
    try {
      const authUser = await auth.authenticate()
      const user = await User.findOrFail(authUser.id)

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()
      let goalsQuery = user.related('goals').query()
      goalsQuery = Goal.filter(filters)
      const goals = await goalsQuery.orderBy(sort, order).paginate(page, per)

      return inertia.render('goals/index', {
        goals: goals.toJSON(),
      })
    } catch (error) {
      console.error('Error fetching goals:', error)
      return inertia.render('goals/index', {
        errors: { message: 'Failed to fetch goals', detail: error.message },
      })
    }
  }

  public async create({ auth, inertia }: HttpContext) {
    try {
      const authUser = await auth.authenticate()
      await User.findOrFail(authUser.id)

      return inertia.render('goals/create')
    } catch {
      return inertia.render('auth/login', {
        errors: { message: 'User not authenticated' },
      })
    }
  }

  public async store({ auth, request, response, inertia }: HttpContext) {
    try {
      const authUser = await auth.authenticate()
      const user = await User.findOrFail(authUser.id)

      const payload = await request.validateUsing(createGoalValidator)
      const goal = await Goal.create({
        category: payload.category,
        dietId: payload.dietId,
        challengeId: payload.challengeId,
        primaryFocus: payload.primaryFocus,
        targetCaloricIntake: payload.targetCaloricIntake !== undefined && payload.targetCaloricIntake !== '' 
          ? Number(payload.targetCaloricIntake) 
          : null,
        targetCaloricDeficit: payload.targetCaloricDeficit !== undefined && payload.targetCaloricDeficit !== '' 
          ? Number(payload.targetCaloricDeficit) 
          : null,
        targetReps: payload.targetReps !== undefined && payload.targetReps !== '' 
          ? Number(payload.targetReps) 
          : null,
        targetDistanceKm: payload.targetDistanceKm !== undefined && payload.targetDistanceKm !== '' 
          ? Number(payload.targetDistanceKm) 
          : null,
        timeframeDays: payload.timeframeDays !== undefined && payload.timeframeDays !== '' 
          ? Number(payload.timeframeDays) 
          : null,
      })

      await user.related('goals').attach([goal.id])

      if (payload.dietId) {
        return response.redirect().toRoute('diets.show', { id: payload.dietId }, {
          flash: { status: 'success', message: 'Goal added successfully' },
        })
      } else {
        return response.redirect().toRoute('goals.index', [], {
          flash: { status: 'success', message: 'Goal added successfully' },
        })
      }
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('goals/create', {
          errors: error.messages,
          formData: request.all(),
        })
      }
      console.error('Error adding goal:', error)
      return inertia.render('goals/create', {
        errors: { message: 'Failed to add goal', detail: error.message },
        formData: request.all(),
      })
    }
  }

  public async show({ auth, params, inertia }: HttpContext) {
    try {
      const authUser = await auth.authenticate()
      const user = await User.findOrFail(authUser.id)

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return inertia.render('goals/index', {
          errors: { message: 'Valid goal ID is required in the URL' },
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      if (!goal) {
        return inertia.render('goals/index', {
          errors: { message: 'Goal not found for this user' },
        })
      }

      return inertia.render('goals/show', {
        goal: goal.toJSON(),
      })
    } catch (error) {
      console.error('Error fetching goal:', error)
      return inertia.render('goals/index', {
        errors: { message: 'Failed to fetch goal', detail: error.message },
      })
    }
  }

  public async edit({ auth, params, inertia }: HttpContext) {
    try {
      const authUser = await auth.authenticate()
      const user = await User.findOrFail(authUser.id)

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return inertia.render('goals/index', {
          errors: { message: 'Valid goal ID is required in the URL' },
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      if (!goal) {
        return inertia.render('goals/index', {
          errors: { message: 'Goal not found for this user' },
        })
      }

      return inertia.render('goals/edit', {
        goal: goal.toJSON(),
      })
    } catch (error) {
      console.error('Error fetching goal for edit:', error)
      return inertia.render('goals/index', {
        errors: { message: 'Failed to fetch goal for editing', detail: error.message },
      })
    }
  }

  public async update({ auth, request, response, params, inertia }: HttpContext) {
    try {
      const authUser = await auth.authenticate()
      const user = await User.findOrFail(authUser.id)

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return inertia.render('goals/edit', {
          errors: { message: 'Valid goal ID is required in the URL' },
          formData: request.all(),
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      if (!goal) {
        return inertia.render('goals/index', {
          errors: { message: 'Goal not found for this user' },
        })
      }

      const payload = await request.validateUsing(updateGoalValidator)

      await goal.merge({
        category: payload.category || goal.category,
        dietId: payload.dietId ?? goal.dietId,
        challengeId: payload.challengeId ?? goal.challengeId,
        primaryFocus: payload.primaryFocus || goal.primaryFocus,
        targetCaloricIntake: payload.targetCaloricIntake !== undefined && payload.targetCaloricIntake !== '' 
          ? Number(payload.targetCaloricIntake) 
          : goal.targetCaloricIntake,
        targetCaloricDeficit: payload.targetCaloricDeficit !== undefined && payload.targetCaloricDeficit !== '' 
          ? Number(payload.targetCaloricDeficit) 
          : goal.targetCaloricDeficit,
        targetReps: payload.targetReps !== undefined && payload.targetReps !== '' 
          ? Number(payload.targetReps) 
          : goal.targetReps,
        targetDistanceKm: payload.targetDistanceKm !== undefined && payload.targetDistanceKm !== '' 
          ? Number(payload.targetDistanceKm) 
          : goal.targetDistanceKm,
        timeframeDays: payload.timeframeDays !== undefined && payload.timeframeDays !== '' 
          ? Number(payload.timeframeDays) 
          : goal.timeframeDays,
      }).save()

      return response.redirect().toRoute('goals.index', [], {
        flash: { status: 'success', message: 'Goal updated successfully' },
      })
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('goals/edit', {
          errors: error.messages,
          formData: request.all(),
          goal: { id: params.id },
        })
      }
      console.error('Error updating goal:', error)
      return inertia.render('goals/edit', {
        errors: { message: 'Failed to update goal', detail: error.message },
        formData: request.all(),
        goal: { id: params.id },
      })
    }
  }

  public async destroy({ auth, params, response, inertia }: HttpContext) {
    try {
      const authUser = await auth.authenticate()
      const user = await User.findOrFail(authUser.id)

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return inertia.render('goals/index', {
          errors: { message: 'Valid goal ID is required in the URL' },
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      if (!goal) {
        return inertia.render('goals/index', {
          errors: { message: 'Goal not found for this user' },
        })
      }

      await user.related('goals').detach([Number(goalId)])

      return response.redirect().toRoute('goals.index', [], {
        flash: { status: 'success', message: 'Goal removed successfully' },
      })
    } catch (error) {
      console.error('Error removing goal:', error)
      return inertia.render('goals/index', {
        errors: { message: 'Failed to remove goal', detail: error.message },
      })
    }
  }
}
