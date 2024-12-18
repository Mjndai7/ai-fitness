import app from '@adonisjs/core/services/app'
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import type { StatusPageRange, StatusPageRenderer } from '@adonisjs/core/types/http'

export default class HttpExceptionHandler extends ExceptionHandler {
  protected debug = !app.inProduction
  protected renderStatusPages = app.inProduction

  protected statusPages: Record<StatusPageRange, StatusPageRenderer> = {
    '404': (error, { inertia }) => inertia.render('errors/not_found', { error }),
    '500..599': (error, { inertia }) => inertia.render('errors/server_error', { error }),
  }

  async handle(error: unknown, ctx: HttpContext) {
    const { request, response } = ctx

    // Type guard to check if error is an object with a status and message
    if (this.isHttpException(error)) {
      if (request.url().startsWith('/api')) {
        return response.status(error.status || 500).json({
          message: error.message,
          stack: this.debug ? error.stack : undefined,
        })
      }
    }

    return super.handle(error, ctx)
  }

  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }

  // Type guard to check if the error is an instance of Error with status and message
  private isHttpException(error: unknown): error is { status: number, message: string, stack?: string } {
    return typeof error === 'object' && error !== null && 'status' in error && 'message' in error
  }
}
