import type { HttpContext } from '@adonisjs/core/http'
import MealLog from '#models/meal_log'
import Diet from '#models/diet'
import Goal from '#models/goal'
import { createMealLogValidator, updateMealLogValidator } from '#validators/meal_log'

export default class MealLogsInertiaController {
  public async index({ request, auth, inertia }: HttpContext) {
    const { page = 1, perPage = 10 } = request.qs()
    const user = auth.user!

    const mealLogs = await MealLog.query()
      .where('user_id', user.id)
      .preload('diet')
      .preload('goal')
      .paginate(page, perPage)

    return inertia.render('meal-logs/index', { mealLogs })
  }

  public async show({ params, auth, inertia }: HttpContext) {
    const user = auth.user!

    const mealLog = await MealLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .preload('diet')
      .preload('goal')
      .firstOrFail()

    return inertia.render('meal-logs/show', { mealLog })
  }



// In your controller
public async create({ inertia }: HttpContext) {
  // Keep existing diet query
  const diets = await Diet.query()
    .select('id', 'name', 'mealType', 'calories', 'proteins', 'carbs', 'fats')

  // Extract dietIds from the fetched diets
  const dietIds = diets.map((diet) => diet.id)

  // Fetch goals related to those dietIds
  const goals = await Goal.query()
    .whereIn('diet_id', dietIds)
    .select('id', 'diet_id', 'targetCaloricIntake') // Use correct column names

      return inertia.render('meal-logs/create', {
        diets,
        goals: goals.map((goal) => ({
          id: goal.id,
          dietId: goal.dietId, // Ensure your Goal model has dietId as @column
          label: `Goal ${goal.id} (${goal.targetCaloricIntake} kcal)` // ✅ Template literal used
        }))
      })
    }


  public async store({ request, auth, response }: HttpContext) {
    const user = auth.user!
    const data = await request.validateUsing(createMealLogValidator)

    const mealLog = new MealLog()
    mealLog.fill(data)
    mealLog.userId = user.id
    await mealLog.save()

    return response.redirect().toRoute('meal_logs.index')
  }

  public async edit({ params, auth, inertia }: HttpContext) {
    const user = auth.user!

    const mealLog = await MealLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .firstOrFail()

    return inertia.render('meal-logs/edit', { mealLog })
  }

  public async update({ request, params, auth, response }: HttpContext) {
    const user = auth.user!
    const data = await request.validateUsing(updateMealLogValidator)

    const mealLog = await MealLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .firstOrFail()

    mealLog.merge(data)
    await mealLog.save()

    return response.redirect().toRoute('meal_logs.index')
  }

  public async destroy({ params, auth, response }: HttpContext) {
    const user = auth.user!

    const mealLog = await MealLog.query()
      .where('user_id', user.id)
      .where('id', params.id)
      .firstOrFail()

    await mealLog.delete()

    return response.redirect().toRoute('meal_logs.index')
  }

  public async getMealPlan({ auth, inertia }: HttpContext) {
    const user = auth.user!

    const diet = await Diet.query().where('user_id', user.id).firstOrFail()
    const goal = await Goal.query().where('user_id', user.id).firstOrFail()
    const mealLogs = await MealLog.query()
      .where('user_id', user.id)
      .where('date', new Date())
      .exec()

    const totalCalories = mealLogs.reduce((sum, log) => sum + log.calories, 0)
    const totalProteins = mealLogs.reduce((sum, log) => sum + log.proteins, 0)
    const totalCarbs = mealLogs.reduce((sum, log) => sum + log.carbs, 0)
    const totalFats = mealLogs.reduce((sum, log) => sum + log.fats, 0)

    const targetCalories = goal.targetCaloricIntake || 0
    const targetProteins = diet.proteins ?? 0
    const targetCarbs = diet.carbs ?? 0
    const targetFats = diet.fats ?? 0
    const caloricDeficit = goal.targetCaloricDeficit || 0

    return inertia.render('meal-logs/meal-plan', {
      mealPlan: diet,
      mealLogs: mealLogs,
      totalCalories: totalCalories,
      totalProteins: totalProteins,
      totalCarbs: totalCarbs,
      totalFats: totalFats,
      targetCalories: targetCalories,
      caloricDeficit: caloricDeficit,
      progress: {
        calories: (totalCalories / targetCalories) * 100 || 0,
        proteins: (totalProteins / targetProteins) * 100 || 0,
        carbs: (totalCarbs / targetCarbs) * 100 || 0,
        fats: (totalFats / targetFats) * 100 || 0
      },
      tips: [
        `You have consumed ${totalCalories} calories today. Your target is ${targetCalories} calories.`,
        `You have a caloric deficit of ${caloricDeficit} calories.`,
        `Adjust your portions to meet your daily caloric goals.`,
        `Ensure you're getting enough protein to meet your dietary needs.`
      ]
    })
  }

  public async getNutritionFacts({ auth, inertia }: HttpContext) {
    const user = auth.user!

    const mealLogs = await MealLog.query()
      .where('user_id', user.id)
      .exec()

    const totalCalories = mealLogs.reduce((sum, log) => sum + log.calories, 0)
    const totalProteins = mealLogs.reduce((sum, log) => sum + log.proteins, 0)
    const totalCarbs = mealLogs.reduce((sum, log) => sum + log.carbs, 0)
    const totalFats = mealLogs.reduce((sum, log) => sum + log.fats, 0)
    const totalFiber = mealLogs.reduce((sum, log) => sum + log.fiber, 0)
    const totalVitaminA = mealLogs.reduce((sum, log) => sum + log.vitaminA, 0)
    const totalVitaminC = mealLogs.reduce((sum, log) => sum + log.vitaminC, 0)
    const totalCalcium = mealLogs.reduce((sum, log) => sum + log.calcium, 0)
    const totalIron = mealLogs.reduce((sum, log) => sum + log.iron, 0)

    return inertia.render('meal-logs/nutritionfacts', {
      totalCalories,
      totalProteins,
      totalCarbs,
      totalFats,
      totalFiber,
      totalVitaminA,
      totalVitaminC,
      totalCalcium,
      totalIron
    })
  }

  public async compareMealLogsWithDietPlan({ auth, inertia }: HttpContext) {
    const user = auth.user!

    const diet = await Diet.query().where('user_id', user.id).firstOrFail()
    const goal = await Goal.query().where('user_id', user.id).firstOrFail()
    const mealLogs = await MealLog.query()
      .where('user_id', user.id)
      .where('date', new Date())
      .exec()

    const totalCalories = mealLogs.reduce((sum, log) => sum + log.calories, 0)
    const totalProteins = mealLogs.reduce((sum, log) => sum + log.proteins, 0)
    const totalCarbs = mealLogs.reduce((sum, log) => sum + log.carbs, 0)
    const totalFats = mealLogs.reduce((sum, log) => sum + log.fats, 0)

    const targetCalories = goal.targetCaloricIntake || 0
    const targetProteins = diet.proteins ?? 0
    const targetCarbs = diet.carbs ?? 0
    const targetFats = diet.fats ?? 0

    const progress = {
      calories: (totalCalories / targetCalories) * 100 || 0,
      proteins: (totalProteins / targetProteins) * 100 || 0,
      carbs: (totalCarbs / targetCarbs) * 100 || 0,
      fats: (totalFats / targetFats) * 100 || 0
    }

    const recommendations = [
      `Your calorie intake is ${totalCalories} out of ${targetCalories} calories.`,
      totalProteins > targetProteins ? 'You have exceeded your daily protein goal.' : 'Increase your protein intake to meet your goal.',
      totalCarbs > targetCarbs ? 'You have exceeded your daily carb goal.' : 'Increase your carb intake to meet your goal.',
      totalFats > targetFats ? 'You have exceeded your daily fat goal.' : 'Increase your fat intake to meet your goal.'
    ]

    return inertia.render('meal-logs/compare', {
      dietPlan: diet,
      goal: goal,
      mealLogs: mealLogs,
      totalCalories: totalCalories,
      totalProteins: totalProteins,
      totalCarbs: totalCarbs,
      totalFats: totalFats,
      targetCalories: targetCalories,
      targetProteins: targetProteins,
      targetCarbs: targetCarbs,
      targetFats: targetFats,
      progress: progress,
      recommendations: recommendations
    })
  }
}
