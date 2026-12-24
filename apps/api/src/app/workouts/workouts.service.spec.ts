import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { WorkoutsService } from './workouts.service';
import { ProfileService } from '../profile/profile.service';
import { PrismaService } from '../prisma/prisma.service';
import { dateOnlyToUtc, todayIso } from '../config/date.util';

describe('WorkoutsService', () => {
  let service: WorkoutsService;
  let prisma: {
    workout: {
      findMany: jest.Mock;
      create: jest.Mock;
      deleteMany: jest.Mock;
    };
  };
  let profileService: { getOrCreate: jest.Mock };

  beforeEach(async () => {
    prisma = {
      workout: {
        findMany: jest.fn().mockResolvedValue([]),
        create: jest.fn(async ({ data }) => ({ id: 1, ...data })),
        deleteMany: jest.fn().mockResolvedValue({ count: 1 }),
      },
    };
    profileService = {
      getOrCreate: jest.fn().mockResolvedValue({
        id: 1,
        user_id: 2,
        weight: 70,
        weight_unit: 'kg',
        goal: 'maintain',
      }),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        WorkoutsService,
        { provide: PrismaService, useValue: prisma },
        { provide: ProfileService, useValue: profileService },
      ],
    }).compile();

    service = moduleRef.get(WorkoutsService);
  });

  it('estimates calories from the profile weight and freezes them on the log', async () => {
    const result = await service.create(2, {
      workout_type: 'cardio',
      duration_minutes: 30,
    });

    // 70kg cardio for 30min -> 257 kcal
    expect(prisma.workout.create).toHaveBeenCalledWith({
      data: {
        userId: 2,
        workoutType: 'cardio',
        durationMinutes: 30,
        caloriesBurned: 257,
        performedOn: dateOnlyToUtc(todayIso()),
      },
    });
    expect(result).toEqual({
      id: 1,
      workout_type: 'cardio',
      duration_minutes: 30,
      calories_burned: 257,
      performed_on: todayIso(),
    });
  });

  it('uses the profile weight unit (lbs) in the estimate', async () => {
    profileService.getOrCreate.mockResolvedValue({
      id: 1,
      user_id: 2,
      weight: 154,
      weight_unit: 'lbs',
      goal: 'maintain',
    });

    const result = await service.create(2, {
      workout_type: 'walking',
      duration_minutes: 30,
    });

    expect(result.calories_burned).toBe(128);
  });

  it('lists a day scoped to the user + day', async () => {
    prisma.workout.findMany.mockResolvedValue([
      {
        id: 5,
        userId: 2,
        workoutType: 'hiit',
        durationMinutes: 20,
        caloriesBurned: 221,
        performedOn: dateOnlyToUtc('2026-01-05'),
        createdAt: new Date(),
      },
    ]);

    await expect(service.findForDay(2, '2026-01-05')).resolves.toEqual([
      {
        id: 5,
        workout_type: 'hiit',
        duration_minutes: 20,
        calories_burned: 221,
        performed_on: '2026-01-05',
      },
    ]);
    expect(prisma.workout.findMany).toHaveBeenCalledWith({
      where: { userId: 2, performedOn: dateOnlyToUtc('2026-01-05') },
      orderBy: { id: 'asc' },
    });
  });

  it('deletes only the caller-owned workout', async () => {
    await service.remove(2, 9);
    expect(prisma.workout.deleteMany).toHaveBeenCalledWith({
      where: { id: 9, userId: 2 },
    });
  });

  it('throws NotFound when the workout does not exist for the user', async () => {
    prisma.workout.deleteMany.mockResolvedValue({ count: 0 });
    await expect(service.remove(2, 999)).rejects.toThrow(NotFoundException);
  });
});
