import type { HttpContext } from '@adonisjs/core/http'
import Goal from '#models/goal'
import User from '#models/user'
import { createGoalValidator, updateGoalValidator } from '#validators/goal'

export default class GoalsController {
  /**
   * Display a listing of the user's goals
   */
  public async index({ auth, request, inertia }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        })
      }

      const { page = 1, per = 10, sort = 'createdAt', order = 'desc', ...filters } = request.qs()
      let goalsQuery = user.related('goals').query()
      goalsQuery = Goal.filter(filters)
      const goals = await goalsQuery.orderBy(sort, order).paginate(page, per)

      return inertia.render('goals/index', {
        goals: goals.toJSON(), // Pass paginated goals as props
      })
    } catch (error) {
      console.error('Error fetching goals:', error)
      return inertia.render('goals/index', {
        errors: { message: 'Failed to fetch goals', detail: error.message },
      })
    }
  }

  /**
   * Show the form for creating a new goal
   */
  public async create({ auth, inertia }: HttpContext) {
    const user = await auth.user
    if (!user) {
      return inertia.render('auth/login', {
        errors: { message: 'User not authenticated' },
      })
    }

    return inertia.render('goals/create')
  }

  /**
   * Store a newly created goal
   */
  public async store({ auth, request, response, inertia }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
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

      return response.redirect().toRoute('goals.index', [], {
        flash: { status: 'success', message: 'Goal added successfully' },
      })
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

  /**
   * Display a specific goal
   */
  public async show({ auth, params, inertia }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        })
      }

      const goalId = params.id
      if (!goalId || isNaN(Number(goalId))) {
        return inertia.render('goals/index', {
          errors: { message: 'Valid goal ID is required in the URL' },
        })
      }

      const goal = await user.related('goals').query().where('goals.id', Number(goalId)).first()
      console.log('Fetched Goal:', goal ? goal.toJSON() : 'Not found') // Debug log

      if (!goal) {
        return inertia.render('goals/index', {
          errors: { message: 'Goal not found for this user' },
        })
      }

      return inertia.render('goals/show', {
        goal: goal.toJSON(), // Pass goal as props
      })
    } catch (error) {
      console.error('Error fetching goal:', error)
      return inertia.render('goals/index', {
        errors: { message: 'Failed to fetch goal', detail: error.message },
      })
    }
  }

  /**
   * Show the form for editing a goal
   */
  public async edit({ auth, params, inertia }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        })
      }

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
        goal: goal.toJSON(), // Pass goal as props for pre-filling form
      })
    } catch (error) {
      console.error('Error fetching goal for edit:', error)
      return inertia.render('goals/index', {
        errors: { message: 'Failed to fetch goal for editing', detail: error.message },
      })
    }
  }

  /**
   * Update a specific goal
   */
  public async update({ auth, request, response, params, inertia }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        })
      }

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

      return response.redirect().toRoute('goals.index', [], {
        flash: { status: 'success', message: 'Goal updated successfully' },
      })
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('goals/edit', {
          errors: error.messages,
          formData: request.all(),
          goal: { id: params.id }, // Pass goal ID to re-fetch on error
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

  /**
   * Remove a specific goal
   */
  public async destroy({ auth, params, response, inertia }: HttpContext) {
    try {
      const user = await auth.user
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        })
      }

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