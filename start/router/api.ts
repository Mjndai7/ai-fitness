import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

router
  .group(() => {
    // Auth routes
    router
      .group(() => {
        router.get('csrf-token', '#controllers/api/auth_controller.csrfToken').as('csrfToken')
        router.post('register', '#controllers/api/auth_controller.register').as('register')
        router.post('otp', '#controllers/api/auth_controller.otp').as('otp')
        router.post('login', '#controllers/api/auth_controller.store').as('login')
      })
      .prefix('auth')
      .as('auth')

    // Authenticated routes
    router
      .group(() => {
        // Users
        router
          .group(() => {
            router.get('me', '#controllers/api/users_controller.me').as('users.me')
            router.put('me', '#controllers/api/users_controller.updateMe').as('users.updateMe')
            router.delete('me', '#controllers/api/users_controller.destroy').as('users.destroy')
          })
          .prefix('users')
          .as('users')

        // Allergies (New Routes Based on Second Change)
        router
          .group(() => {
            router.get('allergies', '#controllers/api/allergies_controller.index').as('allergies.index')
            router.post('allergies', '#controllers/api/allergies_controller.store').as('allergies.store')
            router.get('allergies/show', '#controllers/api/allergies_controller.show').as('allergies.show')
            router.put('allergies', '#controllers/api/allergies_controller.update').as('allergies.update')
            router.delete('allergies', '#controllers/api/allergies_controller.destroy').as('allergies.destroy')
          })
          .prefix('users')
          .as('allergies')

        // Activities
        router
          .resource('activity', '#controllers/api/activities_controller')
          .apiOnly()
          .as('activity')

        // Diets
        router
          .group(() => {
            router.resource('diets', '#controllers/api/diets_controller').apiOnly().as('global')
            router.resource('users.diets', '#controllers/api/diets_controller')
              .apiOnly()
              .params({ users: 'userId' })
              .as('userDiets')
          })
          .as('diets')

        // Goals
        router
          .group(() => {
            router.resource('goals', '#controllers/api/goals_controller').apiOnly().as('global')
            router.resource('users.goals', '#controllers/api/goals_controller')
              .apiOnly()
              .params({ users: 'userId' })
              .as('userGoals')
          })
          .as('goals')

        // Challenges
        router
          .group(() => {
            router.resource('challenges', '#controllers/api/challenges_controller').apiOnly().as('global')
            router.resource('users.challenges', '#controllers/api/challenges_controller')
              .apiOnly()
              .params({ users: 'userId' })
              .as('userChallenges')
          })
          .as('challenges')

        // Settings
        router
          .resource('settings', '#controllers/api/settings_controller')
          .only(['index', 'show', 'update'])
          .as('settings')

        // Profiles
        router
          .resource('profiles', '#controllers/api/profiles_controller')
          .apiOnly()
          .as('profiles')
      })
      .use(middleware.auth({ guards: ['web', 'api'] }))
      .as('authenticated')
  })
  .prefix('api/v1')
  .as('api.v1')

// Updated URLs for Postman Testing

// Auth Routes
// POST /api/v1/auth/register
// POST /api/v1/auth/otp
// POST /api/v1/auth/login

// User Routes
// GET /api/v1/users/me
// PUT /api/v1/users/me
// DELETE /api/v1/users/me

// Allergy Routes (New)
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