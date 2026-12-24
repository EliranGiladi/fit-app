import {
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client';
import { buildDatabaseUrl } from '../../database/database-url';

/**
 * Single Prisma client for the Nest app (driver adapter: node-postgres).
 * Schema is managed by Prisma migrations only — no `db push` at runtime.
 * The connection URL is assembled from the same DB_* env vars the Prisma CLI
 * uses (see prisma.config.ts + database/database-url.ts).
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(config: ConfigService) {
    const url = buildDatabaseUrl({
      DB_HOST: config.get<string>('DB_HOST'),
      DB_PORT: String(config.get<number>('DB_PORT')),
      DB_USER: config.get<string>('DB_USER'),
      DB_PASSWORD: config.get<string>('DB_PASSWORD'),
      DB_NAME: config.get<string>('DB_NAME'),
      DB_SSL: config.get<string>('DB_SSL'),
    });
    if (!url) {
      throw new Error('Database config is incomplete (missing DB_USER / DB_PASSWORD)');
    }
    super({ adapter: new PrismaPg({ connectionString: url }) });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
