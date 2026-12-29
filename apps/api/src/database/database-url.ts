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

/**
 * TLS options for the node-postgres driver (used by the Prisma driver adapter
 * at runtime). Managed poolers such as Supabase present a CA that isn't in
 * Node's trust store, and `pg` verifies the chain for `sslmode=require` (unlike
 * libpq / the Prisma CLI). Encrypt the connection without chain verification,
 * matching the intent of `sslmode=require` in buildDatabaseUrl.
 */
export function buildPgSsl(
  env: DatabaseEnv,
): { rejectUnauthorized: false } | undefined {
  return env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined;
}

/**
 * Pool config for the node-postgres driver at runtime. The `sslmode=require`
 * query parameter is stripped from the URL because `pg` parses the connection
 * string AFTER the config object and would overwrite the `ssl` option with a
 * strict verifier; TLS is instead controlled by the explicit `ssl` option.
 */
export function buildPgConfig(
  env: DatabaseEnv,
): { connectionString: string; ssl?: { rejectUnauthorized: false } } | undefined {
  const connectionString = buildDatabaseUrl({ ...env, DB_SSL: 'false' });
  if (!connectionString) {
    return undefined;
  }
  const ssl = buildPgSsl(env);
  return ssl ? { connectionString, ssl } : { connectionString };
}
