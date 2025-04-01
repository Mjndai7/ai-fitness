import { middleware } from '#start/kernel';
import router from '@adonisjs/core/services/router';

// API Routes under /api/v1
router
  .group(() => {
    // Auth routes (Public)
    router
      .group(() => {
        router.get('csrf-token', '#controllers/api/auth_controller.csrfToken').as('csrfToken');
        router.post('register', '#controllers/api/auth_controller.register').as('register');
        router.post('otp', '#controllers/api/auth_controller.otp').as('otp');
        router.post('login', '#controllers/api/auth_controller.store').as('login');
      })
      .prefix('auth')
      .as('auth');

    // Authenticated routes (using only 'api' guard)
    router
      .group(() => {
        // Users
        router
          .group(() => {
            router.get('me', '#controllers/api/users_controller.me').as('users.me');
            router.put('me', '#controllers/api/users_controller.updateMe').as('users.updateMe');
            router.delete('me', '#controllers/api/users_controller.destroy').as('users.destroy');
          })
          .prefix('users')
          .as('users');

        // Allergies
        router
          .group(() => {
            router.get('allergies', '#controllers/api/allergies_controller.index').as('allergies.index');
            router.post('allergies', '#controllers/api/allergies_controller.store').as('allergies.store');
            router.get('allergies/show/:allergyName', '#controllers/api/allergies_controller.show').as('allergies.show');
            router.put('allergies/update/:allergyName', '#controllers/api/allergies_controller.update').as('allergies.update');
            router.delete('allergies/destroy/:allergyName', '#controllers/api/allergies_controller.destroy').as('allergies.destroy');
          })
          .prefix('users')
          .as('allergies');

        // Diets
        router
          .group(() => {
            router.get('diets', '#controllers/api/diets_controller.index').as('diets.index');
            router.post('diets', '#controllers/api/diets_controller.store').as('diets.store');
            router.get('diets/show/:id', '#controllers/api/diets_controller.show').as('diets.show');
            router.put('diets/update/:id', '#controllers/api/diets_controller.update').as('diets.update');
            router.delete('diets/destroy/:id', '#controllers/api/diets_controller.destroy').as('diets.destroy');
          })
          .prefix('users')
          .as('diets');

        // Activities
        router
          .group(() => {
            router.get('activities', '#controllers/api/activities_controller.index').as('activities.index');
            router.post('activities', '#controllers/api/activities_controller.store').as('activities.store');
            router.get('activities/:id', '#controllers/api/activities_controller.show').as('activities.show');
            router.put('activities/:id', '#controllers/api/activities_controller.update').as('activities.update');
            router.delete('activities/:id', '#controllers/api/activities_controller.destroy').as('activities.destroy');
            router.get('activities/daily-summary', '#controllers/api/activities_controller.dailySummary').as('activities.dailySummary');
          })
          .prefix('users')
          .as('activities');

        // Goals
        router
          .group(() => {
            router
              .resource('goals', '#controllers/api/goals_controller')
              .apiOnly()
              .as('userGoals');
          })
          .prefix('users')
          .as('goals');

        // Challenges
        router
          .group(() => {
            router.get('challenges', '#controllers/api/challenges_controller.index').as('challenges.index');
            router.post('challenges', '#controllers/api/challenges_controller.store').as('challenges.store');
            router.get('challenges/:id', '#controllers/api/challenges_controller.show').as('challenges.show');
            router.put('challenges/:id', '#controllers/api/challenges_controller.update').as('challenges.update');
            router.delete('challenges/:id', '#controllers/api/challenges_controller.destroy').as('challenges.destroy');
          })
          .prefix('users')
          .as('challenges');

        // Profiles (Updated to match user-specific focus)
        router
          .group(() => {
            router.get('profiles', '#controllers/api/profiles_controller.index').as('profiles.index');
            router.post('profiles', '#controllers/api/profiles_controller.store').as('profiles.store');
            router.get('profiles/show', '#controllers/api/profiles_controller.show').as('profiles.show'); // No :id since it's user-specific
            router.put('profiles', '#controllers/api/profiles_controller.update').as('profiles.update');
            router.delete('profiles', '#controllers/api/profiles_controller.destroy').as('profiles.destroy');
          })
          .prefix('users')
          .as('profiles');

        // Settings (Updated to match API version)
        router
          .group(() => {
            router.get('settings', '#controllers/api/settings_controller.index').as('settings.index');
            router.get('settings/:name', '#controllers/api/settings_controller.show').as('settings.show');
            router.post('settings', '#controllers/api/settings_controller.store').as('settings.store');
            router.put('settings/:name', '#controllers/api/settings_controller.update').as('settings.update');
            router.delete('settings/:name', '#controllers/api/settings_controller.destroy').as('settings.destroy');
          })
          .prefix('users')
          .as('settings');
      })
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
// PUT /api/v1/users/me
// DELETE /api/v1/users/me

// Allergy Routes
// GET /api/v1/users/allergies - Fetch all allergies for the authenticated user
// POST /api/v1/users/allergies - Add a new allergy association for the authenticated user
// GET /api/v1/users/allergies/show?allergyName=dairy - Show a specific allergy for the authenticated user
// PUT /api/v1/users/allergies?allergyName=dairy - Update an allergy association for the authenticated user
// DELETE /api/v1/users/allergies?allergyName=dairy - Remove an allergy association for the authenticated user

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
// GET /api/v1/users/:userId/goals
// POST /api/v1/users/:userId/goals
// GET /api/v1/users/:userId/goals/:id
// PUT /api/v1/users/:userId/goals/:id
// DELETE /api/v1/users/:userId/goals/:id

// Challenge Routes
// GET /api/v1/challenges
// POST /api/v1/challenges
// GET /api/v1/challenges/:id
// PUT /api/v1/challenges/:id
// DELETE /api/v1/challenges/:id

// User Challenge Routes
// GET /api/v1/users/:userId/challenges
// POST /api/v1/users/:userId/challenges
// GET /api/v1/users/:userId/challenges/:id
// PUT /api/v1/users/:userId/challenges/:id
// DELETE /api/v1/users/:userId/challenges/:id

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