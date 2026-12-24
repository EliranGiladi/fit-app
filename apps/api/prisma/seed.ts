import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import { PrismaClient } from '../src/generated/prisma/client';
import { buildDatabaseUrl } from '../src/database/database-url';

const ADMIN_EMAIL = 'admin@fit.local';
const BCRYPT_ROUNDS = 12;

/**
 * Idempotent seed: inserts the bootstrap admin only when missing.
 * The password comes from .env (SEED_ADMIN_PASSWORD) — never hardcoded.
 * Uses the same DB_* variables as the API and the Prisma CLI.
 */
async function main() {
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!password || password.length < 8) {
    throw new Error('SEED_ADMIN_PASSWORD must be set in .env (min 8 chars) before seeding');
  }

  const url = buildDatabaseUrl(process.env);
  if (!url) {
    throw new Error('DB_USER and DB_PASSWORD must be set in .env before seeding');
  }

  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
  try {
    const passwordHash = bcrypt.hashSync(password, BCRYPT_ROUNDS);
    await prisma.user.upsert({
      where: { email: ADMIN_EMAIL },
      create: { email: ADMIN_EMAIL, passwordHash, userRole: 'admin' },
      update: {},
    });
    console.log(`Seeded admin ${ADMIN_EMAIL}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
