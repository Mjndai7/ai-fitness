import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import type { Authenticators } from '@adonisjs/auth/types'

/**
 * Auth middleware is used to authenticate HTTP requests and deny
 * access to unauthenticated users.
 */
export default class AuthMiddleware {
  async handle(
    ctx: HttpContext,
    next: NextFn,
    options: {
      guards?: (keyof Authenticators)[]
    } = {}
  ) {
    const authHeader = ctx.request.header('Authorization');

    // Check if Authorization header exists and is a Bearer token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return ctx.response.status(401).json({ message: 'Unauthorized: Missing or invalid token' });
    }

    // Extract the token from the header
    const token = authHeader.split(' ')[1];

    try {
      // Use the 'api' guard by default if no guards are specified
      await ctx.auth.authenticateUsing(options.guards || ['api', 'web']);

      // Optionally, you can validate the token further
      if (!this.isValidToken(token)) {
        return ctx.response.status(401).json({ message: 'Unauthorized: Invalid token' });
      }

      // Allow the request to proceed
      await next();
    } catch (error) {
      // Return a JSON response for unauthorized access
      return ctx.response.status(401).json({ message: 'Unauthorized access' });
    }
  }

  /**
   * Validates the token. Replace this with your actual validation logic.
   */
  private isValidToken(token: string): boolean {
    // Example token validation logic, replace with actual implementation
    const validTokens = ['your-valid-token']; // Replace with dynamic checks if needed
    return validTokens.includes(token);
  }
}
