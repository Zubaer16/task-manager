import 'dotenv/config'
import path from 'node:path'
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
  // Prisma schema file path
  schema: path.join('prisma', 'schema.prisma'),

  // Database connection URL
  datasource: {
    url: env('DATABASE_URL'),
  },

  // Optional: migration directory
  migrations: {
    path: path.join('prisma', 'migrations'),
  },
})
