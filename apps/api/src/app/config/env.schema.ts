import Joi from 'joi';

/**
 * Fail-fast environment validation: the app refuses to boot with
 * missing or malformed configuration.
 */
export const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().integer().min(1).max(65535).default(1234),
  DB_HOST: Joi.string().hostname().default('localhost'),
  DB_PORT: Joi.number().integer().min(1).max(65535).default(5432),
  DB_USER: Joi.string().default('fit_app'),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().default('fit'),
  // >=32 chars: guard against weak signing keys
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_ACCESS_TTL: Joi.string().default('15m'),
  JWT_REFRESH_TTL_DAYS: Joi.number().integer().min(1).default(7),
  CORS_ORIGINS: Joi.string()
    .default('http://localhost:5173,http://127.0.0.1:5173'),
  SEED_ADMIN_PASSWORD: Joi.string().min(8).required(),
  // Optional: enables AI meal calorie estimation
  GEMINI_API_KEY: Joi.string().allow('').optional(),
  GEMINI_MODEL: Joi.string().default('gemini-3.5-flash-lite'),
}).unknown(true);
