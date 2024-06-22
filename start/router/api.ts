import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

router
  .group(() => {
    router
      .group(() => {
        router.post('register', '#controllers/api/auth_controller.register').as('register')
        router.post('otp', '#controllers/api/auth_controller.otp').as('otp')
        router.post('login', '#controllers/api/auth_controller.store').as('login')
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router
          .resource('activity', '#controllers/api/activities_controller')
          .apiOnly()
          .as('activity')
      })
      .use(middleware.auth())
  })
  .prefix('api/v1')
  .as('api.v1')
