import router from '@adonisjs/core/services/router'

router
  .group(() => {
    router.get('/', () => {
      return 'Hello World'
    })
    router
      .group(() => {
        router.post('register', '#controllers/api/auth_controller.register')
        router.post('otp/save', '#controllers/api/auth_controller.saveOtp')
        router.post('otp', '#controllers/api/auth_controller.otp')
        router.post('login', '#controllers/api/auth_controller.store')
      })
      .prefix('auth')
  })
  .prefix('v1')
