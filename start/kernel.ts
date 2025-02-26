import router from '@adonisjs/core/services/router'
import server from '@adonisjs/core/services/server'

/**
 * The error handler is used to convert an exception
 * to a HTTP response.
 */
server.errorHandler(() => import('#exceptions/handler'))

/**
 * Server middleware - runs on all HTTP requests
 */
server.use([
  () => import('#middleware/container_bindings_middleware'),
  () => import('@adonisjs/static/static_middleware'),
  () => import('@adonisjs/cors/cors_middleware'),
  () => import('@adonisjs/vite/vite_middleware'),
  () => import('@adonisjs/inertia/inertia_middleware'),
  () => import('#middleware/forceJsonResponse'),
])

/**
 * Router middleware - runs only on routes with registered handlers
 */
router.use([
  // Global middleware for all routes
  () => import('@adonisjs/core/bodyparser_middleware'),
  () => import('@adonisjs/auth/initialize_auth_middleware'),
])

/**
 * Named middleware groups for specific route types
 */
export const middleware = router.named({
  // Web-specific middleware (session + CSRF)
  web: [
    () => import('@adonisjs/session/session_middleware'),
    () => import('@adonisjs/shield/shield_middleware')
  ],

  // API-specific middleware (if any)
  api: [
    // Add API-specific middleware here if needed
  ],

  // Your existing named middleware
  roleOrPermission: () => import('adonis-lucid-permission/role_or_permission_middleware'),
  permission: () => import('adonis-lucid-permission/permission_middleware'),
  role: () => import('adonis-lucid-permission/role_middleware'),
  guest: () => import('#middleware/guest_middleware'),
  auth: () => import('#middleware/auth_middleware'),
})