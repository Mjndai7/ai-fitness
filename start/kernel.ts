import router from '@adonisjs/core/services/router'
import server from '@adonisjs/core/services/server'

// Error handler
server.errorHandler(() => import('#exceptions/handler'))

// Server middleware (applied to all HTTP requests)
server.use([
  () => import('#middleware/container_bindings_middleware'),
  () => import('@adonisjs/static/static_middleware'),
  () => import('@adonisjs/cors/cors_middleware'),
  () => import('@adonisjs/vite/vite_middleware'),
  () => import('@adonisjs/inertia/inertia_middleware'),
])

// Router middleware (applied to all registered routes)
router.use([
  () => import('@adonisjs/core/bodyparser_middleware'),
  () => import('@adonisjs/auth/initialize_auth_middleware'),
])

// Named middleware (for specific routes or groups)
export const middleware = router.named({
  session: () => import('@adonisjs/session/session_middleware'),
  shield: () => import('@adonisjs/shield/shield_middleware'),
  roleOrPermission: () => import('adonis-lucid-permission/role_or_permission_middleware'),
  permission: () => import('adonis-lucid-permission/permission_middleware'),
  role: () => import('adonis-lucid-permission/role_middleware'),
  guest: () => import('#middleware/guest_middleware'),
  auth: () => import('#middleware/auth_middleware'),
})