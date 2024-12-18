// start/middleware/forceJsonResponse.ts
import type { HttpContext } from '@adonisjs/core/http';

export default class ForceJsonResponse {
  public async handle({ request, response }: HttpContext, next: () => Promise<void>) {
    if (request.url().startsWith('/api')) {
      console.log('Force JSON Response middleware triggered');
      response.header('Content-Type', 'application/json');
    }
    await next();
  }
}
