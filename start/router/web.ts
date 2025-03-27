import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

// Home route (Public)
router.get('/', '#controllers/home_controller.index')

// Guest routes (login, register)
router.group(() => {
  router.group(() => {
    router.any('', '#controllers/login_controller.index').as('login.index')
    router.on('otp').renderInertia('auth/otp').as('login.otp')
    router.any('verify', '#controllers/login_controller.store').as('login.verify')
  }).prefix('login')

  router.group(() => {
    router.any('', '#controllers/register_controller.index').as('register.index')
  }).prefix('register')
})
.use(middleware.session()) // Session management
.use(middleware.shield())  // CSRF protection (replaces middleware.web)
.use(middleware.guest())   // Ensures unauthenticated users only

// Authenticated routes
router.group(() => {
  router.group(() => {
    router.get('me', '#controllers/users_controller.me').as('users.me')
    router.put('me', '#controllers/users_controller.updateMe').as('users.updateMe')
    router.delete('me', '#controllers/users_controller.destroy').as('users.destroy')
  }).prefix('users')

  router.group(() => {
    router.get('', '#controllers/settings_controller.index').as('settings.index')
    router.get(':page', '#controllers/settings_controller.show').as('settings.show')
  }).prefix('settings')

  router.group(() => {
    router.get('', '#controllers/allergies_controller.index').as('allergies.index')
    router.get('create', '#controllers/allergies_controller.create').as('allergies.create')
    router.post('', '#controllers/allergies_controller.store').as('allergies.store')
    router.get(':allergyName', '#controllers/allergies_controller.show').as('allergies.show')
    router.get(':allergyName/edit', '#controllers/allergies_controller.edit').as('allergies.edit')
    router.patch(':allergyName', '#controllers/allergies_controller.update').as('allergies.update')
    router.delete(':allergyName', '#controllers/allergies_controller.destroy').as('allergies.destroy')
  }).prefix('allergies')

  router.group(() => {
    router.get('', '#controllers/goals_controller.index').as('goals.index')
    router.get('create', '#controllers/goals_controller.create').as('goals.create')
    router.post('', '#controllers/goals_controller.store').as('goals.store')
    router.get(':id', '#controllers/goals_controller.show').as('goals.show')
    router.get(':id/edit', '#controllers/goals_controller.edit').as('goals.edit')
    router.put(':id', '#controllers/goals_controller.update').as('goals.update')
    router.delete(':id', '#controllers/goals_controller.destroy').as('goals.destroy')
  }).prefix('goals')

  router.group(() => {
    router.get('', '#controllers/diets_controller.index').as('diets.index')
    router.get('create', '#controllers/diets_controller.create').as('diets.create')
    router.post('', '#controllers/diets_controller.store').as('diets.store')
    router.get(':id', '#controllers/diets_controller.show').as('diets.show')
    router.get(':id/edit', '#controllers/diets_controller.edit').as('diets.edit')
    router.put(':id', '#controllers/diets_controller.update').as('diets.update')
    router.delete(':id', '#controllers/diets_controller.destroy').as('diets.destroy')
  }).prefix('diets')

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

  router.resource('activity', '#controllers/activities_controller')
    .as('activity') // Named route prefix for resource

  // Inertia Pages
  router.on('calendar').renderInertia('calendar').as('calendar')
  router.on('messages').renderInertia('messages').as('messages')
  router.on('weight').renderInertia('weight').as('weight')
  router.on('diet').renderInertia('diet').as('diet')
  router.on('exercise').renderInertia('exercise').as('exercise')
  router.on('dashboard').renderInertia('dashboard').as('dashboard')

  router.post('logout', '#controllers/auth_controller.logout').as('logout')
})
.use(middleware.session()) // Session management
.use(middleware.shield())  // CSRF protection (replaces middleware.web)
.use(middleware.auth())    // Web session authentication