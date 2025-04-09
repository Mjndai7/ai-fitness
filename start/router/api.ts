import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

// API Routes under /api/v1
router
  .group(() => {
    // Public Auth Routes
    router
      .group(() => {
        router.get('csrf-token', '#controllers/api/auth_controller.csrfToken').as('csrfToken');
        router.post('register', '#controllers/api/auth_controller.register').as('register');
        router.post('otp', '#controllers/api/auth_controller.otp').as('otp');
        router.post('login', '#controllers/api/auth_controller.store').as('login');
      })
      .prefix('auth')
      .as('auth');

    // Authenticated Routes (User-Specific)
    router
      .group(() => {
        // Users
        router.get('me', '#controllers/api/users_controller.me').as('users.me');
        router.patch('me', '#controllers/api/users_controller.updateMe').as('users.updateMe');
        router.delete('me', '#controllers/api/users_controller.destroy').as('users.destroy');

        // Allergies
        router.get('allergies', '#controllers/api/allergies_controller.index').as('allergies.index');
        router.post('allergies', '#controllers/api/allergies_controller.store').as('allergies.store');
        router.get('allergies/:allergyName', '#controllers/api/allergies_controller.show').as('allergies.show');
        router.patch('allergies/:allergyName', '#controllers/api/allergies_controller.update').as('allergies.update');
        router.delete('allergies/:allergyName', '#controllers/api/allergies_controller.destroy').as('allergies.destroy');

        // Diets
        router.get('diets', '#controllers/api/diets_controller.index').as('diets.index');
        router.post('diets', '#controllers/api/diets_controller.store').as('diets.store');
        router.get('diets/:id', '#controllers/api/diets_controller.show').as('diets.show');
        router.patch('diets/:id', '#controllers/api/diets_controller.update').as('diets.update');
        router.delete('diets/:id', '#controllers/api/diets_controller.destroy').as('diets.destroy');

        // Activities
        router.get('activities', '#controllers/api/activities_controller.index').as('activities.index');
        router.post('activities', '#controllers/api/activities_controller.store').as('activities.store');
        router.get('activities/:id', '#controllers/api/activities_controller.show').as('activities.show');
        router.patch('activities/:id', '#controllers/api/activities_controller.update').as('activities.update');
        router.delete('activities/:id', '#controllers/api/activities_controller.destroy').as('activities.destroy');
        router.get('activities/daily-summary', '#controllers/api/activities_controller.dailySummary').as('activities.dailySummary');

        // Goals
        router
          .resource('goals', '#controllers/api/goals_controller')
          .only(['index', 'store', 'show', 'update', 'destroy'])
          .as('goals');

        // Challenges
        router.get('challenges', '#controllers/api/challenges_controller.index').as('challenges.index');
        router.post('challenges', '#controllers/api/challenges_controller.store').as('challenges.store');
        router.get('challenges/:id', '#controllers/api/challenges_controller.show').as('challenges.show');
        router.patch('challenges/:id', '#controllers/api/challenges_controller.update').as('challenges.update');
        router.delete('challenges/:id', '#controllers/api/challenges_controller.destroy').as('challenges.destroy');

        // Plans
        router.get('plans', '#controllers/api/plans_controller.index').as('plans.index');
        router.post('plans', '#controllers/api/plans_controller.store').as('plans.store');
        router.get('plans/:id', '#controllers/api/plans_controller.show').as('plans.show');
        router.patch('plans/:id', '#controllers/api/plans_controller.update').as('plans.update');
        router.delete('plans/:id', '#controllers/api/plans_controller.destroy').as('plans.destroy');
        router.get('plans/analyze-meal-logs', '#controllers/api/plans_controller.analyzeMealLogsAgainstPlan').as('plans.analyzeMealLogs');
        router.get('plans/analyze-exercise-logs', '#controllers/api/plans_controller.analyzeExerciseLogsAgainstPlan').as('plans.analyzeExerciseLogs');

        // Meal Logs
        router.get('meal-logs', '#controllers/api/meal_logs_controller.index').as('mealLogs.index');
        router.post('meal-logs', '#controllers/api/meal_logs_controller.store').as('mealLogs.store');
        router.get('meal-logs/:id', '#controllers/api/meal_logs_controller.show').as('mealLogs.show');
        router.patch('meal-logs/:id', '#controllers/api/meal_logs_controller.update').as('mealLogs.update');
        router.delete('meal-logs/:id', '#controllers/api/meal_logs_controller.destroy').as('mealLogs.destroy');
        router.get('meal-logs/meal-plan', '#controllers/api/meal_logs_controller.getMealPlan').as('mealLogs.mealPlan');
        router.get('meal-logs/nutrition-facts', '#controllers/api/meal_logs_controller.getNutritionFacts').as('mealLogs.nutritionFacts');

        // Exercise Logs
        router.get('exercise-logs', '#controllers/api/exercise_logs_controller.index').as('exerciseLogs.index');
        router.post('exercise-logs', '#controllers/api/exercise_logs_controller.store').as('exerciseLogs.store');
        router.get('exercise-logs/:id', '#controllers/api/exercise_logs_controller.show').as('exerciseLogs.show');
        router.patch('exercise-logs/:id', '#controllers/api/exercise_logs_controller.update').as('exerciseLogs.update');
        router.delete('exercise-logs/:id', '#controllers/api/exercise_logs_controller.destroy').as('exerciseLogs.destroy');
        router.get('exercise-logs/analyze', '#controllers/api/exercise_logs_controller.analyzeExerciseLogsAgainstPlan').as('exerciseLogs.analyze');

        // Profiles
        router.get('profiles', '#controllers/api/profiles_controller.index').as('profiles.index');
        router.post('profiles', '#controllers/api/profiles_controller.store').as('profiles.store');
        router.get('profiles/show', '#controllers/api/profiles_controller.show').as('profiles.show');
        router.patch('profiles', '#controllers/api/profiles_controller.update').as('profiles.update');
        router.delete('profiles', '#controllers/api/profiles_controller.destroy').as('profiles.destroy');

        // Settings
        router.get('settings', '#controllers/api/settings_controller.index').as('settings.index');
        router.get('settings/:name', '#controllers/api/settings_controller.show').as('settings.show');
        router.post('settings', '#controllers/api/settings_controller.store').as('settings.store');
        router.patch('settings/:name', '#controllers/api/settings_controller.update').as('settings.update');
        router.delete('settings/:name', '#controllers/api/settings_controller.destroy').as('settings.destroy');

        // Analytics
        router.get('analytics', '#controllers/api/analytics_controller.analytics').as('analytics');
      })
      .prefix('users')
      .use(middleware.auth({ guards: ['api'] }))
      .as('authenticated');
  })
  .prefix('api/v1')
  .as('api.v1');

// Updated URLs for Postman Testing (No CSRF Required)

// Auth Routes
// POST /api/v1/auth/register
// POST /api/v1/auth/otp
// POST /api/v1/auth/login

// User Routes
// GET /api/v1/users/me
// PATCH /api/v1/users/me
// DELETE /api/v1/users/me

// Allergy Routes
// GET /api/v1/users/allergies
// POST /api/v1/users/allergies
// GET /api/v1/users/allergies/:allergyName
// PATCH /api/v1/users/allergies/:allergyName
// DELETE /api/v1/users/allergies/:allergyName

// Diet Routes
// GET /api/v1/users/diets
// POST /api/v1/users/diets
// GET /api/v1/users/diets/:id
// PATCH /api/v1/users/diets/:id
// DELETE /api/v1/users/diets/:id

// Activity Routes
// GET /api/v1/users/activities
// POST /api/v1/users/activities
// GET /api/v1/users/activities/:id
// PATCH /api/v1/users/activities/:id
// DELETE /api/v1/users/activities/:id
// GET /api/v1/users/activities/daily-summary

// Goal Routes
// GET /api/v1/users/goals
// POST /api/v1/users/goals
// GET /api/v1/users/goals/:id
// PATCH /api/v1/users/goals/:id
// DELETE /api/v1/users/goals/:id

// Challenge Routes
// GET /api/v1/users/challenges
// POST /api/v1/users/challenges
// GET /api/v1/users/challenges/:id
// PATCH /api/v1/users/challenges/:id
// DELETE /api/v1/users/challenges/:id

// Plans Routes
// GET /api/v1/users/plans
// POST /api/v1/users/plans
// GET /api/v1/users/plans/:id
// PATCH /api/v1/users/plans/:id
// DELETE /api/v1/users/plans/:id
// GET /api/v1/users/plans/analyze-meal-logs?date=2025-04-09
// GET /api/v1/users/plans/analyze-exercise-logs?date=2025-04-09

// Meal Logs Routes
// GET /api/v1/users/meal-logs
// POST /api/v1/users/meal-logs
// GET /api/v1/users/meal-logs/:id
// PATCH /api/v1/users/meal-logs/:id
// DELETE /api/v1/users/meal-logs/:id
// GET /api/v1/users/meal-logs/meal-plan?date=2025-04-09
// GET /api/v1/users/meal-logs/nutrition-facts

// Exercise Logs Routes
// GET /api/v1/users/exercise-logs
// POST /api/v1/users/exercise-logs
// GET /api/v1/users/exercise-logs/:id
// PATCH /api/v1/users/exercise-logs/:id
// DELETE /api/v1/users/exercise-logs/:id
// GET /api/v1/users/exercise-logs/analyze?date=2025-04-09

// Profile Routes
// GET /api/v1/users/profiles
// POST /api/v1/users/profiles
// GET /api/v1/users/profiles/show
// PATCH /api/v1/users/profiles
// DELETE /api/v1/users/profiles

// Settings Routes
// GET /api/v1/users/settings
// GET /api/v1/users/settings/:name
// POST /api/v1/users/settings
// PATCH /api/v1/users/settings/:name
// DELETE /api/v1/users/settings/:name

// Analytics Routes
// GET /api/v1/users/analytics