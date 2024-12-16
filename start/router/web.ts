import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
import AutoSwagger from 'adonis-autoswagger'
import swagger from '#config/swagger'
import env from '#start/env'

// returns swagger in YAML
router.get('/swagger', async () => {
  return AutoSwagger.default.docs(router.toJSON(), swagger)
})

// Renders Swagger-UI and passes YAML-output of /swagger
router.get('/api-docs', async () => {
  return env.get('NODE_ENV') !== 'production'
    ? AutoSwagger.default.ui('/swagger', swagger)
    : AutoSwagger.default.scalar('/swagger')
})

<<<<<<< Updated upstream
router
  .group(() => {
    router
      .group(() => {
        router.any('', '#controllers/login_controller.index')
        router.on('otp').renderInertia('auth/otp')
        router.any('verify', '#controllers/login_controller.store')
      })
      .prefix('login')

    router
      .group(() => {
        router.any('', '#controllers/register_controller.index')
        // router.post('', '#controllers/register_controller.store')
      })
      .prefix('register')
  })
  .use(middleware.guest())

router
  .group(() => {
    router.get('/', '#controllers/home_controller.index')
=======


// Guest Routes
router.group(() => {
  router.group(() => {
    router.any('', '#controllers/login_controller.index');
    router.on('otp').renderInertia('auth/otp');
    router.any('verify', '#controllers/login_controller.store');
  }).prefix('login');

  router.group(() => {
    router.any('', '#controllers/register_controller.index');
  }).prefix('register');

  // Home route
  router.get('/', '#controllers/home_controller.index');
}).use(middleware.guest());

// Authenticated Routes
router.group(() => {
  router.get('dashboard', '#controllers/dashboard_controller.index');
>>>>>>> Stashed changes

    router
      .group(() => {
        router.get('', '#controllers/settings_controller.index').as('settings.index')
        router.get(':page', '#controllers/settings_controller.show').as('settings.show')
      })
      .prefix('settings')
      .as('settings')

    router.resource('activity', '#controllers/activities_controller')

    router.on('calendar').renderInertia('calendar')
    router.on('messages').renderInertia('messages')
    router.on('weight').renderInertia('weight')
    router.on('diet').renderInertia('diet')
    router.on('exercise').renderInertia('exercise')
    router.on('allergies').renderInertia('allergies')
    router.post('logout', async ({ auth, response }) => {
      await auth.use('web').logout()
      return response.redirect('/login')
    })
  })
  .use(middleware.auth())

router.on('*').renderInertia('errors/not_found')
