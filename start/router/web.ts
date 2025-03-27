import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

// Home route
router.get('/', '#controllers/home_controller.index')

// Guest routes (login, register)
router.group(() => {
  router.group(() => {
    router.any('', '#controllers/login_controller.index')
    router.on('otp').renderInertia('auth/otp')
    router.any('verify', '#controllers/login_controller.store')
  }).prefix('login')

  router.group(() => {
    router.any('', '#controllers/register_controller.index')
  }).prefix('register')
})
.use(middleware.session())
.use(middleware.shield())
.use(middleware.guest())

// Authenticated routes
router.group(() => {
  router.group(() => {
    router.get('me', '#controllers/users_controller.me')
    router.put('me', '#controllers/users_controller.updateMe')
    router.delete('me', '#controllers/users_controller.destroy')
  }).prefix('users')

  router.group(() => {
    router.get('', '#controllers/settings_controller.index')
    router.get(':page', '#controllers/settings_controller.show')
  }).prefix('settings')

  router.group(() => {
    router.get('', '#controllers/allergies_controller.index')
    router.get('create', '#controllers/allergies_controller.create')
    router.post('', '#controllers/allergies_controller.store')
    router.get(':allergyName', '#controllers/allergies_controller.show')
    router.get(':allergyName/edit', '#controllers/allergies_controller.edit')
    router.patch(':allergyName', '#controllers/allergies_controller.update')
    router.delete(':allergyName', '#controllers/allergies_controller.destroy')
  }).prefix('allergies')

  router.group(() => {
    router.get('', '#controllers/goals_controller.index')
    router.get('create', '#controllers/goals_controller.create')
    router.post('', '#controllers/goals_controller.store')
    router.get(':id', '#controllers/goals_controller.show')
    router.get(':id/edit', '#controllers/goals_controller.edit')
    router.put(':id', '#controllers/goals_controller.update')
    router.delete(':id', '#controllers/goals_controller.destroy')
  }).prefix('goals')

  router.group(() => {
    router.get('', '#controllers/diets_controller.index')
    router.get('create', '#controllers/diets_controller.create')
    router.post('', '#controllers/diets_controller.store')
    router.get(':id', '#controllers/diets_controller.show')
    router.get(':id/edit', '#controllers/diets_controller.edit')
    router.put(':id', '#controllers/diets_controller.update')
    router.delete(':id', '#controllers/diets_controller.destroy')
  }).prefix('diets')

  router.group(() => {
    router.get('', '#controllers/profiles_controller.index')
    router.post('', '#controllers/profiles_controller.store')
    router.get(':id', '#controllers/profiles_controller.show')
    router.put(':id', '#controllers/profiles_controller.update')
    router.delete(':id', '#controllers/profiles_controller.destroy')
  }).prefix('profiles')

  router.group(() => {
    router.get('', '#controllers/challenges_controller.index')
    router.get('create', '#controllers/challenges_controller.create')
    router.post('', '#controllers/challenges_controller.store')
    router.get(':id', '#controllers/challenges_controller.show')
    router.get(':id/edit', '#controllers/challenges_controller.edit')
    router.put(':id', '#controllers/challenges_controller.update')
    router.delete(':id', '#controllers/challenges_controller.destroy')
  }).prefix('challenges')

  router.resource('activity', '#controllers/activities_controller')

  router.on('calendar').renderInertia('calendar')
  router.on('messages').renderInertia('messages')
  router.on('weight').renderInertia('weight')
  router.on('diet').renderInertia('diet')
  router.on('exercise').renderInertia('exercise')
  router.on('dashboard').renderInertia('dashboard')

  router.post('logout', '#controllers/auth_controller.logout')
})
.use(middleware.session())
.use(middleware.shield())
.use(middleware.auth())