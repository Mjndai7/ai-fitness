import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
import AutoSwagger from 'adonis-autoswagger'
import swagger from '#config/swagger'
import env from '#start/env'

// Swagger Documentation Routes (Public)
router.get('/swagger', async () => {
  return AutoSwagger.default.docs(router.toJSON(), swagger)
})

router.get('/api-docs', async () => {
  return env.get('NODE_ENV') !== 'production'
    ? AutoSwagger.default.ui('/swagger', swagger)
    : AutoSwagger.default.scalar('/swagger')
})

// Public Home Route
router.get('/', '#controllers/home_controller.index')

// Guest Routes (with CSRF protection)
router.group(() => {
  // Login Routes
  router.group(() => {
    router.any('', '#controllers/login_controller.index')
    router.on('otp').renderInertia('auth/otp')
    router.any('verify', '#controllers/login_controller.store')
  }).prefix('login')

  // Registration Routes
  router.group(() => {
    router.any('', '#controllers/register_controller.index')
  }).prefix('register')
})
.use([
  middleware.guest(),
  middleware.web() // Applies session + CSRF
])

// Authenticated Web Routes (CSRF protected)
router.group(() => {
  // User Profile
  router.group(() => {
    router.get('me', '#controllers/users_controller.me').as('users.me')
    router.put('me', '#controllers/users_controller.updateMe').as('users.updateMe')
    router.delete('me', '#controllers/users_controller.destroy').as('users.destroy')
  }).prefix('users')

  // Settings
  router.group(() => {
    router.get('', '#controllers/settings_controller.index').as('settings.index')
    router.get(':page', '#controllers/settings_controller.show').as('settings.show')
  }).prefix('settings')

  // Allergies Controller Routes
  router.group(() => {
    router.get('', '#controllers/allergies_controller.index').as('allergies.index')
    router.get('create', '#controllers/allergies_controller.create').as('allergies.create')
    router.post('', '#controllers/allergies_controller.store').as('allergies.store')
    router.get('show/:allergyName', '#controllers/allergies_controller.show').as('allergies.show')
    router.get('edit/:allergyName', '#controllers/allergies_controller.edit').as('allergies.edit')
    router.patch('update/:allergyName', '#controllers/allergies_controller.update').as('allergies.update')
    router.delete('destroy/:allergyName', '#controllers/allergies_controller.destroy').as('allergies.destroy')
  }).prefix('allergies')

  // Goals Management (Updated for Inertia)
  router.group(() => {
    router.get('', '#controllers/goals_controller.index').as('goals.index')
    router.get('create', '#controllers/goals_controller.create').as('goals.create')
    router.post('', '#controllers/goals_controller.store').as('goals.store')
    router.get(':id', '#controllers/goals_controller.show').as('goals.show')
    router.get(':id/edit', '#controllers/goals_controller.edit').as('goals.edit')
    router.put(':id', '#controllers/goals_controller.update').as('goals.update')
    router.delete(':id', '#controllers/goals_controller.destroy').as('goals.destroy')
  }).prefix('goals')

  // Diets Management (Updated for Inertia)
  router.group(() => {
    router.get('', '#controllers/diets_controller.index').as('diets.index')
    router.get('create', '#controllers/diets_controller.create').as('diets.create')
    router.post('', '#controllers/diets_controller.store').as('diets.store')
    router.get(':id', '#controllers/diets_controller.show').as('diets.show')
    router.get(':id/edit', '#controllers/diets_controller.edit').as('diets.edit')
    router.put(':id', '#controllers/diets_controller.update').as('diets.update')
    router.delete(':id', '#controllers/diets_controller.destroy').as('diets.destroy')
  }).prefix('diets')

  // User Profiles
  router.group(() => {
    router.get('', '#controllers/profiles_controller.index').as('profiles.index')
    router.post('', '#controllers/profiles_controller.store').as('profiles.store')
    router.get(':id', '#controllers/profiles_controller.show').as('profiles.show')
    router.put(':id', '#controllers/profiles_controller.update').as('profiles.update')
    router.delete(':id', '#controllers/profiles_controller.destroy').as('profiles.destroy')
  }).prefix('profiles')

  // Challenges Management (Updated for Inertia)
  router.group(() => {
    router.get('', '#controllers/challenges_controller.index').as('challenges.index')
    router.get('create', '#controllers/challenges_controller.create').as('challenges.create')
    router.post('', '#controllers/challenges_controller.store').as('challenges.store')
    router.get(':id', '#controllers/challenges_controller.show').as('challenges.show')
    router.get(':id/edit', '#controllers/challenges_controller.edit').as('challenges.edit')
    router.put(':id', '#controllers/challenges_controller.update').as('challenges.update')
    router.delete(':id', '#controllers/challenges_controller.destroy').as('challenges.destroy')
  }).prefix('challenges')

  // Activities
  router.resource('activity', '#controllers/activities_controller')

  // Inertia Pages
  router.on('calendar').renderInertia('calendar')
  router.on('messages').renderInertia('messages')
  router.on('weight').renderInertia('weight')
  router.on('diet').renderInertia('diet')
  router.on('exercise').renderInertia('exercise')
  router.on('dashboard').renderInertia('dashboard')

  // Logout
  router.post('logout', async ({ auth, response }) => {
    await auth.use('web').logout()
    return response.redirect('/login')
  })
})
.use([
  middleware.auth(), // Web session authentication
  middleware.web()    // CSRF protection
])