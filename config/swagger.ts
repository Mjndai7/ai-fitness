import path from 'node:path';
import url from 'node:url';

export default {
  path: path.dirname(url.fileURLToPath(import.meta.url)) + '/../', // for AdonisJS v6
  info: {
    title: 'API docs',
    version: '1.0.0',
    description: 'Elloe MyBuddy API documentation',
  },
  tagIndex: 3,
  snakeCase: true,
  debug: true, // Enable debug output
  ignore: ['/swagger', '/api-docs', '/calendar', '/messages', '/weight'],
  preferredPutPatch: 'PUT', // if PUT/PATCH are provided for the same route, prefer PUT
  common: {
    parameters: {}, // OpenAPI conform parameters that are commonly used
    headers: {}, // OpenAPI conform headers that are commonly used
  },
  securitySchemes: {}, // optional
  authMiddlewares: ['auth', 'auth:api'], // optional
  defaultSecurityScheme: 'BearerAuth', // optional
  persistAuthorization: true, // persist authorization between reloads on the swagger page
  showFullPath: false, // the path displayed after endpoint summary
};
