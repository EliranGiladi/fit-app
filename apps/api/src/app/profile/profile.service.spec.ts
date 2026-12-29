import { Test } from '@nestjs/testing';
import { ProfileService } from './profile.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ProfileService', () => {
  let service: ProfileService;
  let prisma: {
    profile: {
      upsert: jest.Mock;
    };
    weightLog: {
      upsert: jest.Mock;
    };
    $transaction: jest.Mock;
  };

  beforeEach(async () => {
    prisma = {
      profile: {
        upsert: jest.fn(),
      },
      weightLog: {
        upsert: jest.fn(),
      },
      $transaction: jest.fn(async (cb: (tx: typeof prisma) => Promise<unknown>) => cb(prisma)),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        ProfileService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = moduleRef.get(ProfileService);
  });

  it('returns the existing profile as snake_case output', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 4,
      userId: 2,
      weight: 82.5,
      weightUnit: 'kg',
      targetWeight: 75,
      targetWeightUnit: 'kg',
      weeklyChange: 0.5,
      weeklyChangeUnit: 'kg',
      goal: 'lose',
    });

    await expect(service.getOrCreate(2)).resolves.toEqual({
      id: 4,
      user_id: 2,
      weight: 82.5,
      weight_unit: 'kg',
      target_weight: 75,
      target_weight_unit: 'kg',
      weekly_change: 0.5,
      weekly_change_unit: 'kg',
      goal: 'lose',
    });
    expect(prisma.profile.upsert).toHaveBeenCalledWith({
      where: { userId: 2 },
      create: {
        userId: 2,
        weight: 70,
        weightUnit: 'kg',
        targetWeight: 70,
        targetWeightUnit: 'kg',
        weeklyChange: 0,
        weeklyChangeUnit: 'kg',
        goal: 'maintain',
      },
      update: {},
    });
  });

  it('creates a neutral default profile on first access', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 1,
      userId: 7,
      weight: 70,
      weightUnit: 'kg',
      targetWeight: 70,
      targetWeightUnit: 'kg',
      weeklyChange: 0,
      weeklyChangeUnit: 'kg',
      goal: 'maintain',
    });

    await expect(service.getOrCreate(7)).resolves.toEqual({
      id: 1,
      user_id: 7,
      weight: 70,
      weight_unit: 'kg',
      target_weight: 70,
      target_weight_unit: 'kg',
      weekly_change: 0,
      weekly_change_unit: 'kg',
      goal: 'maintain',
    });
  });

  it('updates weight, target and pace on an existing profile', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 1,
      userId: 7,
      weight: 80,
      weightUnit: 'kg',
      targetWeight: 75,
      targetWeightUnit: 'kg',
      weeklyChange: 0.5,
      weeklyChangeUnit: 'kg',
      goal: 'lose',
    });

    const updated = await service.update(7, {
      weight: 80,
      weight_unit: 'kg',
      target_weight: 75,
      target_weight_unit: 'kg',
      weekly_change: 0.5,
      weekly_change_unit: 'kg',
    });

    expect(prisma.profile.upsert).toHaveBeenCalledWith({
      where: { userId: 7 },
      create: {
        userId: 7,
        weight: 80,
        weightUnit: 'kg',
        targetWeight: 75,
        targetWeightUnit: 'kg',
        weeklyChange: 0.5,
        weeklyChangeUnit: 'kg',
        goal: 'lose',
      },
      update: {
        weight: 80,
        weightUnit: 'kg',
        targetWeight: 75,
        targetWeightUnit: 'kg',
        weeklyChange: 0.5,
        weeklyChangeUnit: 'kg',
        goal: 'lose',
      },
    });
    expect(prisma.weightLog.upsert).toHaveBeenCalledWith({
      where: { userId_loggedOn: { userId: 7, loggedOn: expect.any(Date) } },
      create: {
        userId: 7,
        weight: 80,
        weightUnit: 'kg',
        loggedOn: expect.any(Date),
      },
      update: { weight: 80, weightUnit: 'kg' },
    });
    expect(updated.goal).toBe('lose');
  });

  it('derives gain goal when target is above current weight', async () => {
    prisma.profile.upsert.mockResolvedValue({
      id: 1,
      userId: 9,
      weight: 50,
      weightUnit: 'kg',
      targetWeight: 70,
      targetWeightUnit: 'kg',
      weeklyChange: 0.5,
      weeklyChangeUnit: 'kg',
      goal: 'gain',
    });

    const updated = await service.update(9, {
      weight: 50,
      weight_unit: 'kg',
      target_weight: 70,
      target_weight_unit: 'kg',
      weekly_change: 0.5,
      weekly_change_unit: 'kg',
    });

    expect(updated.goal).toBe('gain');
  });
});