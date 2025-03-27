import { defineConfig } from '@adonisjs/static'

const staticConfig = defineConfig({
  enabled: true,
  dotFiles: 'ignore',
  etag: true,
  lastModified: true,
  maxAge: 0, // Set to 0 to disable caching in development
  immutable: false
})

export default staticConfig