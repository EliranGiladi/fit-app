/**
 * Builds the PostgreSQL connection URL from the DB_* variables shared with the
 * Nest app (see .env.example). Returns undefined when credentials are absent
 * so the Prisma CLI config can fall back to a placeholder for offline commands
 * such as `prisma generate`.
 */
export interface DatabaseEnv {
  DB_HOST?: string;
  DB_PORT?: string;
  DB_USER?: string;
  DB_PASSWORD?: string;
  DB_NAME?: string;
  DB_SSL?: string;
}

export function buildDatabaseUrl(env: DatabaseEnv): string | undefined {
  const {
    DB_HOST = 'localhost',
    DB_PORT = '5432',
    DB_USER,
    DB_PASSWORD,
    DB_NAME = 'fit',
    DB_SSL,
  } = env;

  if (!DB_USER || !DB_PASSWORD) {
    return undefined;
  }

  const auth = `${encodeURIComponent(DB_USER)}:${encodeURIComponent(DB_PASSWORD)}`;
  // sslmode=require encrypts without verifying the chain (managed Postgres
  // poolers such as Supabase ship a CA that isn't in Node's trust store).
  const ssl = DB_SSL === 'true' ? '?sslmode=require' : '';
  return `postgresql://${auth}@${DB_HOST}:${DB_PORT}/${DB_NAME}${ssl}`;
}
