import { defineConfig } from '@adonisjs/shield'

const shieldConfig = defineConfig({
  csp: {
    enabled: false,
    directives: {},
    reportOnly: false,
  },

  csrf: {
    enabled: true, // Enable CSRF protection generally
    methods: ['POST', 'PUT', 'DELETE'], // Protect these HTTP methods
    exceptRoutes: (ctx) => {
      // Exclude specific routes from CSRF protection
      const url = ctx.request.url()
      if (url.startsWith('/api/v1') || url === '/') {
        return true
      }
      return false
    },
    cookieOptions: {
      httpOnly: false,
      sameSite: true,
      path: '/',
      maxAge: 7200,
    },
  },

  xFrame: {
    enabled: true,
    action: 'DENY',
  },

  hsts: {
    enabled: true,
    maxAge: '180 days',
  },

  contentTypeSniffing: {
    enabled: true,
  },
})

export default shieldConfig
