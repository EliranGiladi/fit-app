import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { JwtModule } from '@nestjs/jwt';
import { envSchema } from './config/env.schema';
import { HealthController } from './health.controller';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { AuthService } from './auth/auth.service';
import { AuthController } from './auth/auth.controller';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { ProfileController } from './profile/profile.controller';
import { ProfileService } from './profile/profile.service';
import { FoodLogsController } from './food-logs/food-logs.controller';
import { FoodLogsService } from './food-logs/food-logs.service';
import { WorkoutsController } from './workouts/workouts.controller';
import { WorkoutsService } from './workouts/workouts.service';
import { SummaryController } from './summary/summary.controller';
import { SummaryService } from './summary/summary.service';
import { AiController } from './ai/ai.controller';
import { GeminiService } from './ai/gemini.service';
import { WeightLogsController } from './weight-logs/weight-logs.controller';
import { WeightLogsService } from './weight-logs/weight-logs.service';
import { PrismaService } from './prisma/prisma.service';

/**
 * Single flat module for the whole (small) API: all controllers, services and
 * the Prisma client live here. Auth remains its own folder (guards/decorators/
 * service) because it is the security core.
 */
@Module({
  imports: [
    // Env validation: boot fails fast on missing/invalid configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: envSchema,
      validationOptions: { abortEarly: false },
    }),
    // JWT signing for the auth service + the global JwtAuthGuard
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: config.get<string>('JWT_ACCESS_TTL') ?? '15m' },
      }),
    }),
    // Baseline per-IP rate limiting. Every named throttler in this list applies
    // to every route, so auth endpoints carry their own stricter `@Throttle`
    // override instead (a second global named throttler would throttle the whole
    // app to a few page refreshes per minute).
    ThrottlerModule.forRoot([
      { name: 'default', ttl: 60_000, limit: 100 },
    ]),
  ],
  controllers: [
    AuthController,
    UsersController,
    ProfileController,
    FoodLogsController,
    WorkoutsController,
    WeightLogsController,
    SummaryController,
    AiController,
    HealthController,
  ],
  providers: [
    PrismaService,
    GeminiService,
    AuthService,
    UsersService,
    ProfileService,
    FoodLogsService,
    WorkoutsService,
    WeightLogsService,
    SummaryService,
    // Global guard chain: rate limit -> JWT auth -> role checks
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
