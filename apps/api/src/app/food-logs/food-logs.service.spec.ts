import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { FoodLogsService } from './food-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { dateOnlyToUtc, todayIso } from '../config/date.util';

describe('FoodLogsService', () => {
  let service: FoodLogsService;
  let prisma: {
    foodLog: {
      findMany: jest.Mock;
      create: jest.Mock;
      deleteMany: jest.Mock;
    };
  };

  beforeEach(async () => {
    prisma = {
      foodLog: {
        findMany: jest.fn().mockResolvedValue([]),
        create: jest.fn(async ({ data }) => ({ id: 1, ...data })),
        deleteMany: jest.fn().mockResolvedValue({ count: 1 }),
      },
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        FoodLogsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = moduleRef.get(FoodLogsService);
  });

  it('lists a day as snake_case output, scoped to the user + day', async () => {
    prisma.foodLog.findMany.mockResolvedValue([
      {
        id: 3,
        userId: 2,
        name: 'Oats',
        calories: 320,
        loggedOn: dateOnlyToUtc('2026-01-05'),
        createdAt: new Date(),
      },
    ]);

    await expect(service.findForDay(2, '2026-01-05')).resolves.toEqual([
      { id: 3, name: 'Oats', calories: 320, logged_on: '2026-01-05' },
    ]);
    expect(prisma.foodLog.findMany).toHaveBeenCalledWith({
      where: { userId: 2, loggedOn: dateOnlyToUtc('2026-01-05') },
      orderBy: { id: 'asc' },
    });
  });

  it('logs a meal for the user on today', async () => {
    const result = await service.create(2, { name: 'Chicken salad', calories: 450 });

    expect(prisma.foodLog.create).toHaveBeenCalledWith({
      data: {
        userId: 2,
        name: 'Chicken salad',
        calories: 450,
        loggedOn: dateOnlyToUtc(todayIso()),
      },
    });
    expect(result).toEqual({
      id: 1,
      name: 'Chicken salad',
      calories: 450,
      logged_on: todayIso(),
    });
  });

  it('deletes only the caller-owned meal', async () => {
    await service.remove(2, 9);
    expect(prisma.foodLog.deleteMany).toHaveBeenCalledWith({
      where: { id: 9, userId: 2 },
    });
  });

  it('throws NotFound when the meal does not exist for the user', async () => {
    prisma.foodLog.deleteMany.mockResolvedValue({ count: 0 });
    await expect(service.remove(2, 999)).rejects.toThrow(NotFoundException);
  });
});
