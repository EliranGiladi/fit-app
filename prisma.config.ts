import 'dotenv/config';
import { defineConfig } from 'prisma/config';
import { buildDatabaseUrl } from './apps/api/src/database/database-url';

/**
 * Prisma CLI config (schema, migrations, seed, datasource URL).
 * One shared root .env feeds the API, the CLI and the Vite client.
 *
 * The fallback URL only lets offline commands (prisma generate) run without
 * a local .env; the API itself still fails fast when DB credentials are missing.
 */
export default defineConfig({
  schema: 'apps/api/prisma/schema.prisma',
  migrations: {
    path: 'apps/api/prisma/migrations',
    seed: 'tsx apps/api/prisma/seed.ts',
  },
  datasource: {
    url:
      buildDatabaseUrl(process.env) ??
      'postgresql://placeholder:placeholder@localhost:5432/fit',
  },
});
