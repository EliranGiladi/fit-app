import 'reflect-metadata';
import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { AppModule } from '../src/app/app.module';

/**
 * E2E suite against the real PostgreSQL database (env from the root .env).
 *
 * Requires Prisma migrations to be applied and the admin seeded:
 *   npm run api:migration:run && npm run api:seed
 * Run with: npm run api:test:e2e  (from the repo root, so ConfigModule finds .env)
 *
 * Emails are unique per run (timestamp suffix) so the suite is idempotent —
 * rows accumulate in the dev DB the same way the live smoke tests do.
 */

const stamp = Date.now();
const userEmail = `e2e-user-${stamp}@example.com`;
const adminEmail = 'admin@fit.local';

let app: INestApplication;
let adminCookie: string;

/** Collect `name=value` pairs from a supertest response's Set-Cookie headers */
function jarFrom(res: request.Response): string {
  const setCookie = res.headers['set-cookie'] ?? [];
  return setCookie
    .map((c) => (Array.isArray(c) ? c[0] : c).split(';')[0])
    .join('; ');
}

beforeAll(async () => {
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  app = moduleRef.createNestApplication();
  // Mirror production bootstrap (main.ts) for the routes under test:
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.setGlobalPrefix('api');
  await app.init();
});

afterAll(async () => {
  await app.close();
});

describe('Fit API (e2e)', () => {
  it('GET /api/health responds 200 (app + DB connected)', async () => {
    const res = await request(app.getHttpServer()).get('/api/health').expect(200);
    expect(res.body).toMatchObject({ status: 'ok' });
  });

  it('rejects weak passwords on public signup with 400', async () => {
    await request(app.getHttpServer())
      .post('/api/users')
      .send({ email: userEmail, password: 'weak' })
      .expect(400);
  });

  it('POST /api/users (public signup) creates a user', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/users')
      .send({ email: userEmail, password: 'E2ePass1' })
      .expect(201);
    expect(res.body).toEqual({
      id: expect.any(Number),
      email: userEmail,
      user_role: 'user',
    });
    // password never leaks in responses
    expect(JSON.stringify(res.body)).not.toMatch(/pass/i);
  });

  it('duplicate signup email returns 409 (DB unique constraint)', async () => {
    await request(app.getHttpServer())
      .post('/api/users')
      .send({ email: userEmail, password: 'E2ePass1' })
      .expect(409);
  });

  it('protected endpoints return 401 without a cookie', async () => {
    await request(app.getHttpServer()).get('/api/users').expect(401);
    await request(app.getHttpServer())
      .put('/api/users/1')
      .send({ user_role: 'admin' })
      .expect(401);
    await request(app.getHttpServer()).get('/api/users/identify').expect(401);
  });

  it('login with wrong password returns 401', async () => {
    await request(app.getHttpServer())
      .post('/api/users/login')
      .send({ email: adminEmail, password: 'definitely-wrong' })
      .expect(401);
  });

  it('admin login (env password) sets auth cookies', async () => {
    const envPassword = process.env.SEED_ADMIN_PASSWORD;
    if (!envPassword) {
      throw new Error('SEED_ADMIN_PASSWORD missing from env — run from repo root');
    }
    const res = await request(app.getHttpServer())
      .post('/api/users/login')
      .send({ email: adminEmail, password: envPassword })
      .expect(200);
    adminCookie = jarFrom(res);
    expect(adminCookie).toContain('access_token=');
    expect(adminCookie).toContain('refresh_token=');
  });

  it('GET /api/users/identify returns the admin role with cookies', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/users/identify')
      .set('Cookie', adminCookie)
      .expect(200);
    // A bare returned string is sent as plain text: res.text === 'admin'
    expect(res.text).toBe('admin');
  });

  it('admin can list users (sees the data just created)', async () => {
    const users = await request(app.getHttpServer())
      .get('/api/users')
      .set('Cookie', adminCookie)
      .expect(200);
    expect(users.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ email: userEmail, user_role: 'user' }),
        expect.objectContaining({ email: adminEmail, user_role: 'admin' }),
      ]),
    );
  });

  it('admin can update a user role (PUT /api/users/:id)', async () => {
    const users = await request(app.getHttpServer())
      .get('/api/users')
      .set('Cookie', adminCookie)
      .expect(200);
    const maybe = users.body.find(
      (u: { email: string }) => u.email === userEmail,
    ) as { id: number } | undefined;
    if (!maybe) throw new Error('e2e user not found');
    await request(app.getHttpServer())
      .put(`/api/users/${maybe.id}`)
      .set('Cookie', adminCookie)
      .send({ user_role: 'user' })
      .expect(200)
      .expect((r: request.Response) => {
        expect(r.body).toEqual({
          id: maybe.id,
          email: userEmail,
          user_role: 'user',
        });
      });
  });

  it('profile + summary endpoints require auth', async () => {
    await request(app.getHttpServer()).get('/api/profile').expect(401);
    await request(app.getHttpServer())
      .put('/api/profile')
      .send({ weight: 80, weight_unit: 'kg', goal: 'lose' })
      .expect(401);
    await request(app.getHttpServer()).get('/api/summary/today').expect(401);
  });

  it('PUT /api/profile saves weight + goal and GET returns it', async () => {
    const saved = await request(app.getHttpServer())
      .put('/api/profile')
      .set('Cookie', adminCookie)
      .send({ weight: 80, weight_unit: 'kg', goal: 'lose' })
      .expect(200);
    expect(saved.body).toMatchObject({ weight: 80, weight_unit: 'kg', goal: 'lose' });

    await request(app.getHttpServer())
      .get('/api/profile')
      .set('Cookie', adminCookie)
      .expect(200)
      .expect((r: request.Response) => {
        expect(r.body).toEqual(saved.body);
      });
  });

  it('POST /api/food-logs logs a meal and DELETE removes it', async () => {
    const meal = await request(app.getHttpServer())
      .post('/api/food-logs')
      .set('Cookie', adminCookie)
      .send({ name: 'E2E Oats', calories: 350 })
      .expect(201);
    expect(meal.body).toMatchObject({ name: 'E2E Oats', calories: 350 });
    expect(typeof meal.body.id).toBe('number');

    await request(app.getHttpServer())
      .delete(`/api/food-logs/${meal.body.id}`)
      .set('Cookie', adminCookie)
      .expect(204);

    const list = await request(app.getHttpServer())
      .get('/api/food-logs')
      .set('Cookie', adminCookie)
      .expect(200);
    expect(
      list.body.find((m: { id: number }) => m.id === meal.body.id),
    ).toBeUndefined();
  });

  it('POST /api/workouts estimates calories burned from the profile', async () => {
    // 80 kg, cardio (MET 7): 7 * 3.5 * 80 / 200 * 30 = 294
    const res = await request(app.getHttpServer())
      .post('/api/workouts')
      .set('Cookie', adminCookie)
      .send({ workout_type: 'cardio', duration_minutes: 30 })
      .expect(201);
    expect(res.body).toMatchObject({
      workout_type: 'cardio',
      duration_minutes: 30,
      calories_burned: 294,
    });

    await request(app.getHttpServer())
      .delete(`/api/workouts/${res.body.id}`)
      .set('Cookie', adminCookie)
      .expect(204);
  });

  it('GET /api/summary/today returns allowance, consumed and remaining', async () => {
    const meal = await request(app.getHttpServer())
      .post('/api/food-logs')
      .set('Cookie', adminCookie)
      .send({ name: 'E2E Pasta', calories: 600 })
      .expect(201);

    const res = await request(app.getHttpServer())
      .get('/api/summary/today')
      .set('Cookie', adminCookie)
      .expect(200);

    // 80 kg + lose: 80 * 30 - 500 = 1900
    expect(res.body.daily_allowance).toBe(1900);
    expect(res.body.calories_consumed).toBeGreaterThanOrEqual(600);
    expect(res.body.remaining_calories).toBe(
      res.body.daily_allowance + res.body.calories_burned - res.body.calories_consumed,
    );
    expect(
      res.body.meals.find((m: { id: number }) => m.id === meal.body.id),
    ).toBeDefined();

    await request(app.getHttpServer())
      .delete(`/api/food-logs/${meal.body.id}`)
      .set('Cookie', adminCookie)
      .expect(204);
  });

  it('POST /api/users/refresh rotates the refresh token', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/users/refresh')
      .set('Cookie', adminCookie)
      .expect(200);
    const newCookie = jarFrom(res);
    expect(newCookie).toContain('refresh_token=');
    // The old refresh cookie must no longer be usable
    await request(app.getHttpServer())
      .post('/api/users/refresh')
      .set('Cookie', adminCookie)
      .expect(401);
    adminCookie = newCookie;
  });

  it('DELETE /api/users/logout revokes the session', async () => {
    await request(app.getHttpServer())
      .delete('/api/users/logout')
      .set('Cookie', adminCookie)
      .expect(200);
    // The (now revoked) refresh token must be rejected afterwards
    await request(app.getHttpServer())
      .post('/api/users/refresh')
      .set('Cookie', adminCookie)
      .expect(401);
  });
});
