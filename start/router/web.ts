import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

// Home route (Public)
router.get('/', '#controllers/home_controller.index').as('home');

// Guest routes (login, register)
router
  .group(() => {
    router
      .group(() => {
        router.any('', '#controllers/login_controller.index').as('login.index');
        router.on('otp').renderInertia('auth/otp').as('login.otp');
        router.any('verify', '#controllers/login_controller.store').as('login.verify');
      })
      .prefix('login');

    router
      .group(() => {
        router.any('', '#controllers/register_controller.index').as('register.index');
      })
      .prefix('register');
  })
  .use(middleware.session())
  .use(middleware.shield())
  .use(middleware.guest());

// Authenticated routes
router
  .group(() => {
    // Users
    router
      .group(() => {
        router.get('me', '#controllers/users_controller.me').as('users.me');
        router.patch('me', '#controllers/users_controller.updateMe').as('users.updateMe');
        router.delete('me', '#controllers/users_controller.destroy').as('users.destroy');
      })
      .prefix('users');

    // Settings (Updated to include all controller methods)
    router
      .group(() => {
        router.get('', '#controllers/settings_controller.index').as('settings.index');
        router.get('create', '#controllers/settings_controller.create').as('settings.create');
        router.post('', '#controllers/settings_controller.store').as('settings.store');
        router.get(':name', '#controllers/settings_controller.show').as('settings.show');
        router.get(':name/edit', '#controllers/settings_controller.edit').as('settings.edit');
        router.patch(':name', '#controllers/settings_controller.update').as('settings.update');
        router.delete(':name', '#controllers/settings_controller.destroy').as('settings.destroy');
      })
      .prefix('settings');

    // Allergies
   router
  .group(() => {
    router.get('', '#controllers/allergies_controller.index').as('allergies.index')
    router.get('create', '#controllers/allergies_controller.create').as('allergies.create')
    router.post('', '#controllers/allergies_controller.store').as('allergies.store')
    router.get(':id', '#controllers/allergies_controller.show').as('allergies.show') // changed
    router.get(':id/edit', '#controllers/allergies_controller.edit').as('allergies.edit') // changed
    router.patch(':id', '#controllers/allergies_controller.update').as('allergies.update') // changed
    router.delete(':id', '#controllers/allergies_controller.destroy').as('allergies.destroy') // changed
  })
  .prefix('allergies')

    // Goals
    router
      .group(() => {
        router.get('', '#controllers/goals_controller.index').as('goals.index');
        router.get('create', '#controllers/goals_controller.create').as('goals.create');
        router.post('', '#controllers/goals_controller.store').as('goals.store');
        router.get(':id', '#controllers/goals_controller.show').as('goals.show');
        router.get(':id/edit', '#controllers/goals_controller.edit').as('goals.edit');
        router.patch(':id', '#controllers/goals_controller.update').as('goals.update');
        router.delete(':id', '#controllers/goals_controller.destroy').as('goals.destroy');
      })
      .prefix('goals');

    // Diets
    router
      .group(() => {
        router.get('', '#controllers/diets_controller.index').as('diets.index');
        router.get('create', '#controllers/diets_controller.create').as('diets.create');
        router.post('', '#controllers/diets_controller.store').as('diets.store');
        router.get(':id', '#controllers/diets_controller.show').as('diets.show');
        router.get(':id/edit', '#controllers/diets_controller.edit').as('diets.edit');
        router.patch(':id', '#controllers/diets_controller.update').as('diets.update');
        router.delete(':id', '#controllers/diets_controller.destroy').as('diets.destroy');
      })
      .prefix('diets');

    // Profiles
router
  .group(() => {
    router.get('', '#controllers/profiles_controller.index').as('profiles.index');
    router.post('', '#controllers/profiles_controller.store').as('profiles.store');
    router.get('create', '#controllers/profiles_controller.create').as('profiles.create');
    router.get('show', '#controllers/profiles_controller.show').as('profiles.show');
    router.patch('', '#controllers/profiles_controller.update').as('profiles.update');
    router.delete('', '#controllers/profiles_controller.destroy').as('profiles.destroy');
  })
  .prefix('profiles');


    // Challenges
    router
      .group(() => {
        router.get('', '#controllers/challenges_controller.index').as('challenges.index');
        router.get('create', '#controllers/challenges_controller.create').as('challenges.create');
        router.post('', '#controllers/challenges_controller.store').as('challenges.store');
        router.get(':id', '#controllers/challenges_controller.show').as('challenges.show');
        router.get(':id/edit', '#controllers/challenges_controller.edit').as('challenges.edit');
        router.patch(':id', '#controllers/challenges_controller.update').as('challenges.update');
        router.delete(':id', '#controllers/challenges_controller.destroy').as('challenges.destroy');
      })
      .prefix('challenges');

    // Activities
    router
      .resource('activity', '#controllers/activities_controller')
      .only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
      .as('activity');

    router
      .get('activity/daily-summary', '#controllers/activities_controller.dailySummary')
      .as('activity.dailySummary');

    // Plans
    router
      .group(() => {
        router.get('analyze-meal-logs', '#controllers/plans_controller.analyzeMealLogsAgainstPlan').as('plans.analyze_meal_logs');
        router.get('analyze-exercise-logs', '#controllers/plans_controller.analyzeExerciseLogsAgainstPlan').as('plans.analyze_exercise_logs');
        router.get('', '#controllers/plans_controller.index').as('plans.index');
        router.get('create', '#controllers/plans_controller.create').as('plans.create');
        router.post('', '#controllers/plans_controller.store').as('plans.store');
        router.get(':id', '#controllers/plans_controller.show').as('plans.show');
        router.get(':id/edit', '#controllers/plans_controller.edit').as('plans.edit');
        router.patch(':id', '#controllers/plans_controller.update').as('plans.update');
        router.delete(':id', '#controllers/plans_controller.destroy').as('plans.destroy');
      })
      .prefix('plans');

    // Meal Logs
    router
    .group(() => {
      router.get('meal-plan/:id', '#controllers/meal_logs_controller.getMealPlan').as('meal_logs.meal_plan');
      router.get('nutrition-facts', '#controllers/meal_logs_controller.getNutritionFacts').as('meal_logs.nutrition_facts');
      router.get('compare/:id', '#controllers/meal_logs_controller.compareMealLogsWithDietPlan').as('meal_logs.compare');
  
      router.get('create', '#controllers/meal_logs_controller.create').as('meal_logs.create');
      router.get('', '#controllers/meal_logs_controller.index').as('meal_logs.index');
      router.post('', '#controllers/meal_logs_controller.store').as('meal_logs.store');
  
      // Dynamic routes come last
      router.get(':id', '#controllers/meal_logs_controller.show').as('meal_logs.show');
      router.get(':id/edit', '#controllers/meal_logs_controller.edit').as('meal_logs.edit');
      router.patch(':id', '#controllers/meal_logs_controller.update').as('meal_logs.update');
      router.delete(':id', '#controllers/meal_logs_controller.destroy').as('meal_logs.destroy');
    })
    .prefix('meal-logs');
  


    // Exercise Logs
    router
      .group(() => {
        router.get('analyze', '#controllers/exercise_logs_controller.getExercisePlan').as('exercise_logs.analyze');
        router.get('', '#controllers/exercise_logs_controller.index').as('exercise_logs.index');
        router.get('create', '#controllers/exercise_logs_controller.create').as('exercise_logs.create');
        router.post('', '#controllers/exercise_logs_controller.store').as('exercise_logs.store');
        router.get(':id', '#controllers/exercise_logs_controller.show').as('exercise_logs.show');
        router.get(':id/edit', '#controllers/exercise_logs_controller.edit').as('exercise_logs.edit');
        router.patch(':id', '#controllers/exercise_logs_controller.update').as('exercise_logs.update');
        router.delete(':id', '#controllers/exercise_logs_controller.destroy').as('exercise_logs.destroy');
      })
      .prefix('exercise-logs');

    // Analytics
    router
      .get('analytics', '#controllers/analytics_controller.analytics')
      .as('analytics');

    // Inertia Pages
    router.on('calendar').renderInertia('calendar').as('calendar');
    router.on('messages').renderInertia('messages').as('messages');
    router.on('weight').renderInertia('weight').as('weight');
    router.on('diet').renderInertia('diet').as('diet');
    router.on('exercise').renderInertia('exercise').as('exercise');
    router.on('dashboard').renderInertia('dashboard').as('dashboard');
    router.on ('features').renderInertia('features').as('features');  

    router.post('logout', '#controllers/auth_controller.logout').as('logout');
  })
  .use(middleware.session())
  .use(middleware.shield())
  .use(middleware.auth());

// Updated Route Descriptions for Testing

// Public Routes
// GET / - Home page (home_controller.index)
// GET|POST /login - Login page (login_controller.index)
// GET /login/otp - OTP page (auth/otp)
// GET|POST /login/verify - Verify login (login_controller.store)
// GET|POST /register - Register page (register_controller.index)

// Authenticated Routes
// GET /users/me - View user profile
// PATCH /users/me - Update user profile
// DELETE /users/me - Delete user account

// GET /settings - List all settings
// GET /settings/create - Show create setting form
// POST /settings - Store a new setting
// GET /settings/:name - Show a specific setting
// GET /settings/:name/edit - Show edit form for a specific setting
// PATCH /settings/:name - Update a specific setting
// DELETE /settings/:name - Delete a specific setting

// GET /allergies - List allergies
// GET /allergies/create - Create allergy form
// POST /allergies - Store new allergy
// GET /allergies/:allergyName - Show allergy
// GET /allergies/:allergyName/edit - Edit allergy form
// PATCH /allergies/:allergyName - Update allergy
// DELETE /allergies/:allergyName - Delete allergy

// GET /goals - List goals
// GET /goals/create - Create goal form
// POST /goals - Store new goal
// GET /goals/:id - Show goal
// GET /goals/:id/edit - Edit goal form
// PATCH /goals/:id - Update goal
// DELETE /goals/:id - Delete goal

// GET /diets - List diets
// GET /diets/create - Create diet form
// POST /diets - Store new diet
// GET /diets/:id - Show diet
// GET /diets/:id/edit - Edit diet form
// PATCH /diets/:id - Update diet
// DELETE /diets/:id - Delete diet

// GET /profiles - View authenticated user's profile
// POST /profiles - Create authenticated user's profile
// GET /profiles/show - Show authenticated user's profile details
// PATCH /profiles - Update authenticated user's profile
// DELETE /profiles - Delete authenticated user's profile

// GET /challenges - List challenges
// GET /challenges/create - Create challenge form
// POST /challenges - Store new challenge
// GET /challenges/:id - Show challenge
// GET /challenges/:id/edit - Edit challenge form
// PATCH /challenges/:id - Update challenge
// DELETE /challenges/:id - Delete challenge

// GET /activity - List activities
// GET /activity/create - Create activity form
// POST /activity - Store new activity
// GET /activity/:id - Show activity
// GET /activity/:id/edit - Edit activity form
// PATCH /activity/:id - Update activity
// DELETE /activity/:id - Delete activity
// GET /activity/daily-summary - Daily activity summary

// GET /plans - List plans
// GET /plans/create - Create plan form
// POST /plans - Store new plan
// GET /plans/:id - Show plan
// GET /plans/:id/edit - Edit plan form
// PATCH /plans/:id - Update plan
// DELETE /plans/:id - Delete plan
// GET /plans/analyze-meal-logs - Analyze meal logs against plan
// GET /plans/analyze-exercise-logs - Analyze exercise logs against plan

// GET /meal-logs - List meal logs
// GET /meal-logs/create - Create meal log form
// POST /meal-logs - Store new meal log
// GET /meal-logs/:id - Show meal log
// GET /meal-logs/:id/edit - Edit meal log form
// PATCH /meal-logs/:id - Update meal log
// DELETE /meal-logs/:id - Delete meal log
// GET /meal-logs/meal-plan - Get meal plan
// GET /meal-logs/nutrition-facts - Get nutrition facts

// GET /exercise-logs - List exercise logs
// GET /exercise-logs/create - Create exercise log form
// POST /exercise-logs - Store new exercise log
// GET /exercise-logs/:id - Show exercise log
// GET /exercise-logs/:id/edit - Edit exercise log form
// PATCH /exercise-logs/:id - Update exercise log
// DELETE /exercise-logs/:id - Delete exercise log
// GET /exercise-logs/analyze - Analyze exercise logs against plan

// GET /analytics - Analytics page
// GET /calendar - Calendar page
// GET /messages - Messages page
// GET /weight - Weight page
// GET /diet - Diet page
// GET /exercise - Exercise page
// GET /dashboard - Dashboard page
// POST /logout - Logout and redirect