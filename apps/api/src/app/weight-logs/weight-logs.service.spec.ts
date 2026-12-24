import { Test } from '@nestjs/testing';
import { WeightLogsService } from './weight-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { dateOnlyToUtc, todayIso } from '../config/date.util';

describe('WeightLogsService', () => {
  let service: WeightLogsService;
  let prisma: {
    weightLog: { findMany: jest.Mock; upsert: jest.Mock };
    profile: { findUnique: jest.Mock; update: jest.Mock; create: jest.Mock };
    $transaction: jest.Mock;
  };

  beforeEach(async () => {
    prisma = {
      weightLog: {
        findMany: jest.fn().mockResolvedValue([]),
        upsert: jest.fn(),
      },
      profile: {
        findUnique: jest.fn(),
        update: jest.fn(),
        create: jest.fn(),
      },
      $transaction: jest.fn(async (cb: (tx: typeof prisma) => Promise<unknown>) => cb(prisma)),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        WeightLogsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = moduleRef.get(WeightLogsService);
  });

  it('lists weight logs as snake_case output ordered by day', async () => {
    prisma.weightLog.findMany.mockResolvedValue([
      {
        id: 1,
        userId: 2,
        weight: 80,
        weightUnit: 'kg',
        loggedOn: dateOnlyToUtc('2026-01-01'),
        createdAt: new Date(),
      },
      {
        id: 2,
        userId: 2,
        weight: 79.5,
        weightUnit: 'kg',
        loggedOn: dateOnlyToUtc('2026-01-02'),
        createdAt: new Date(),
      },
    ]);

    await expect(service.list(2)).resolves.toEqual([
      { id: 1, user_id: 2, weight: 80, weight_unit: 'kg', logged_on: '2026-01-01' },
      { id: 2, user_id: 2, weight: 79.5, weight_unit: 'kg', logged_on: '2026-01-02' },
    ]);
    expect(prisma.weightLog.findMany).toHaveBeenCalledWith({
      where: { userId: 2 },
      orderBy: [{ loggedOn: 'asc' }, { id: 'asc' }],
    });
  });

  it('upserts today\'s weight and syncs the profile current weight', async () => {
    prisma.weightLog.upsert.mockResolvedValue({
      id: 5,
      userId: 2,
      weight: 78,
      weightUnit: 'kg',
      loggedOn: dateOnlyToUtc(todayIso()),
      createdAt: new Date(),
    });
    prisma.profile.findUnique.mockResolvedValue({
      id: 1,
      userId: 2,
      weight: 80,
      weightUnit: 'kg',
      targetWeight: 75,
      targetWeightUnit: 'kg',
      weeklyChange: 0.5,
      weeklyChangeUnit: 'kg',
      goal: 'lose',
    });
    prisma.profile.update.mockResolvedValue({});

    const result = await service.logToday(2, { weight: 78, weight_unit: 'kg' });

    expect(prisma.weightLog.upsert).toHaveBeenCalledWith({
      where: { userId_loggedOn: { userId: 2, loggedOn: dateOnlyToUtc(todayIso()) } },
      create: { userId: 2, weight: 78, weightUnit: 'kg', loggedOn: dateOnlyToUtc(todayIso()) },
      update: { weight: 78, weightUnit: 'kg' },
    });
    expect(prisma.profile.update).toHaveBeenCalledWith({
      where: { userId: 2 },
      data: { weight: 78, weightUnit: 'kg', goal: 'lose' },
    });
    expect(result).toEqual({
      id: 5,
      user_id: 2,
      weight: 78,
      weight_unit: 'kg',
      logged_on: todayIso(),
    });
  });

  it('creates a default profile when none exists', async () => {
    prisma.weightLog.upsert.mockResolvedValue({
      id: 1,
      userId: 7,
      weight: 90,
      weightUnit: 'lbs',
      loggedOn: dateOnlyToUtc(todayIso()),
      createdAt: new Date(),
    });
    prisma.profile.findUnique.mockResolvedValue(null);
    prisma.profile.create.mockResolvedValue({});

    await service.logToday(7, { weight: 90, weight_unit: 'lbs' });

    expect(prisma.profile.create).toHaveBeenCalledWith({
      data: {
        userId: 7,
        weight: 90,
        weightUnit: 'lbs',
        targetWeight: 90,
        targetWeightUnit: 'lbs',
        weeklyChange: 0,
        weeklyChangeUnit: 'lbs',
        goal: 'maintain',
      },
    });
    expect(prisma.profile.update).not.toHaveBeenCalled();
  });
});
