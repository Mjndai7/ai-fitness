import { middleware } from '#start/kernel';
import router from '@adonisjs/core/services/router';

router.group(() => {
  // Auth Routes
  router
    .group(() => {
      router.get('csrf-token', '#controllers/api/auth_controller.csrfToken').as('csrf.token'); // CSRF Token Route
      router.post('register', '#controllers/api/auth_controller.register').as('auth.register');
      router.post('otp', '#controllers/api/auth_controller.otp').as('auth.otp');
      router.post('login', '#controllers/api/auth_controller.store').as('auth.login');
    })
    .prefix('auth');

  // Activity Routes
  router
    .group(() => {
      router
        .resource('activity', '#controllers/api/activities_controller')
        .apiOnly()
        .as('activity');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )

    
  // Diets Routes
  router
    .group(() => {
      router
        .resource('diets', '#controllers/api/diets_controller')
        .apiOnly()
        .as('diets');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )

   
  // User-Specific Diets API Routes
  router
    .group(() => {
      router.get('users/:userId/diets', '#controllers/api/diets_controller.index').as('userDiets.index');
      router.post('users/:userId/diets', '#controllers/api/diets_controller.store').as('userDiets.store');
      router.get('users/:userId/diets/:id', '#controllers/api/diets_controller.show').as('userDiets.show');
      router.put('users/:userId/diets/:id', '#controllers/api/diets_controller.update').as('userDiets.update');
      router.delete('users/:userId/diets/:id', '#controllers/api/diets_controller.destroy').as('userDiets.destroy');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )
   
  // Goal Routes
  router
    .group(() => {
      router
        .resource('goals', '#controllers/api/goals_controller')
        .apiOnly()
        .as('goals');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )

  // User Goals Routes
  router
    .group(() => {
      router.get('users/:user_id/goals', '#controllers/api/goals_controller.index').as('userGoals.index');
      router.post('users/:user_id/goals', '#controllers/api/goals_controller.store').as('userGoals.store');
      router.get('users/:user_id/goals/:id', '#controllers/api/goals_controller.show').as('userGoals.show');
      router.put('users/:user_id/goals/:id', '#controllers/api/goals_controller.update').as('userGoals.update');
      router.delete('users/:user_id/goals/:id', '#controllers/api/goals_controller.destroy').as('userGoals.destroy');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )
  // Challenge Routes
  router
    .group(() => {
      router
        .resource('challenges', '#controllers/api/challenges_controller')
        .apiOnly()
        .as('challenges');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )

  // User Challenge Routes
  router
    .group(() => {
      router.get('users/:user_id/challenges', '#controllers/api/challenges_controller.index').as('userChallenges.index');
      router.post('users/:user_id/challenges', '#controllers/api/challenges_controller.store').as('userChallenges.store');
      router.get('users/:user_id/challenges/:id', '#controllers/api/challenges_controller.show').as('userChallenges.show');
      router.put('users/:user_id/challenges/:id', '#controllers/api/challenges_controller.update').as('userChallenges.update');
      router.delete('users/:user_id/challenges/:id', '#controllers/api/challenges_controller.destroy').as('userChallenges.destroy');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )

  // Settings Routes
  router
    .group(() => {
      router
        .resource('settings', '#controllers/api/settings_controller')
        .only(['index', 'show', 'update'])
        .as('settings');
    })
    .use(middleware.auth());

  // Profile Routes
  router
    .group(() => {
      router
        .resource('profiles', '#controllers/api/profiles_controller')
        .apiOnly()
        .as('profiles');
    })
    .use(
      middleware.auth({
        guards: ['web', 'api']
      })
    )
})
.prefix('api/v1') // Version prefix for all API routes
.as('api.v1');

// URLs for Postman Testing

// Auth Routes
// POST /api/v1/auth/register
// POST /api/v1/auth/otp
// POST /api/v1/auth/login

// Activity Routes
// GET /api/v1/activity
// POST /api/v1/activity
// GET /api/v1/activity/:id
// PUT /api/v1/activity/:id
// DELETE /api/v1/activity/:id

// Diets Routes
// GET /api/v1/diets
// POST /api/v1/diets
// GET /api/v1/diets/:id
// PUT /api/v1/diets/:id
// DELETE /api/v1/diets/:id

// User-Specific Diets API Routes
// GET /api/v1/users/:userId/diets
// POST /api/v1/users/:userId/diets
// GET /api/v1/users/:userId/diets/:id
// PUT /api/v1/users/:userId/diets/:id
// DELETE /api/v1/users/:userId/diets/:id

// Goal Routes
// GET /api/v1/goals
// POST /api/v1/goals
// GET /api/v1/goals/:id
// PUT /api/v1/goals/:id
// DELETE /api/v1/goals/:id

// User Goals Routes
// GET /api/v1/users/:user_id/goals
// POST /api/v1/users/:user_id/goals
// GET /api/v1/users/:user_id/goals/:id
// PUT /api/v1/users/:user_id/goals/:id
// DELETE /api/v1/users/:user_id/goals/:id

// Challenge Routes
// GET /api/v1/challenges
// POST /api/v1/challenges
// GET /api/v1/challenges/:id
// PUT /api/v1/challenges/:id
// DELETE /api/v1/challenges/:id

// User Challenge Routes
// GET /api/v1/users/:user_id/challenges
// POST /api/v1/users/:user_id/challenges
// GET /api/v1/users/:user_id/challenges/:id
// PUT /api/v1/users/:user_id/challenges/:id
// DELETE /api/v1/users/:user_id/challenges/:id

// Settings Routes
// GET /api/v1/settings
// GET /api/v1/settings/:id
// PUT /api/v1/settings/:id

// Profile Routes
// GET /api/v1/profiles
// POST /api/v1/profiles
// GET /api/v1/profiles/:id
// PUT /api/v1/profiles/:id
// DELETE /api/v1/profiles/:id
