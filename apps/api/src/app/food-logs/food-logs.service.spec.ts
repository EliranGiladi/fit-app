import { BadRequestException, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { FoodLogsService } from './food-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { dateOnlyToUtc, todayIso } from '../config/date.util';

jest.mock('../../agents/gemini/gemini', () => ({
  analyzeMeal: jest.fn(),
}));
import { analyzeMeal } from '../../agents/gemini/gemini';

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

  describe('estimateFromText', () => {
    const originalKey = process.env.GEMINI_API_KEY;

    beforeEach(() => {
      process.env.GEMINI_API_KEY = 'test-key';
      (analyzeMeal as jest.Mock).mockReset();
    });

    afterEach(() => {
      if (originalKey === undefined) {
        delete process.env.GEMINI_API_KEY;
      } else {
        process.env.GEMINI_API_KEY = originalKey;
      }
    });

    it('creates one food log per valid estimated item', async () => {
      (analyzeMeal as jest.Mock).mockResolvedValue({
        items: [
          { name: 'Rice', estimated_grams: 150, calories: 195, protein: 4, carbs: 42, fat: 0.4 },
          { name: 'Egg', estimated_grams: 50, calories: 78, protein: 6, carbs: 0.6, fat: 5 },
        ],
        total_calories: 273,
        total_protein: 10,
        total_carbs: 42.6,
        total_fat: 5.4,
      });
      prisma.foodLog.create
        .mockResolvedValueOnce({ id: 10, userId: 2, name: 'Rice', calories: 195, loggedOn: dateOnlyToUtc(todayIso()), createdAt: new Date() })
        .mockResolvedValueOnce({ id: 11, userId: 2, name: 'Egg', calories: 78, loggedOn: dateOnlyToUtc(todayIso()), createdAt: new Date() });

      const result = await service.estimateFromText(2, 'a glass of rice and an egg');

      expect(analyzeMeal).toHaveBeenCalledWith('a glass of rice and an egg');
      expect(prisma.foodLog.create).toHaveBeenCalledTimes(2);
      expect(prisma.foodLog.create).toHaveBeenNthCalledWith(1, {
        data: { userId: 2, name: 'Rice', calories: 195, loggedOn: dateOnlyToUtc(todayIso()) },
      });
      expect(result).toEqual([
        { id: 10, name: 'Rice', calories: 195, logged_on: todayIso() },
        { id: 11, name: 'Egg', calories: 78, logged_on: todayIso() },
      ]);
    });

    it('skips invalid items and keeps valid ones', async () => {
      (analyzeMeal as jest.Mock).mockResolvedValue({
        items: [
          { name: '', calories: 100 },
          { name: 'Apple', calories: 52.7 },
        ],
        total_calories: 152.7,
        total_protein: 0,
        total_carbs: 0,
        total_fat: 0,
      });
      prisma.foodLog.create.mockResolvedValueOnce({ id: 5, userId: 1, name: 'Apple', calories: 53, loggedOn: dateOnlyToUtc(todayIso()), createdAt: new Date() });

      const result = await service.estimateFromText(1, 'apple');

      expect(prisma.foodLog.create).toHaveBeenCalledTimes(1);
      expect(prisma.foodLog.create).toHaveBeenCalledWith({
        data: { userId: 1, name: 'Apple', calories: 53, loggedOn: dateOnlyToUtc(todayIso()) },
      });
      expect(result).toHaveLength(1);
    });

    it('throws when no valid items are returned', async () => {
      (analyzeMeal as jest.Mock).mockResolvedValue({ items: [], total_calories: 0, total_protein: 0, total_carbs: 0, total_fat: 0 });
      await expect(service.estimateFromText(2, '???')).rejects.toThrow(BadRequestException);
      expect(prisma.foodLog.create).not.toHaveBeenCalled();
    });

    it('throws when the Gemini key is missing', async () => {
      delete process.env.GEMINI_API_KEY;
      await expect(service.estimateFromText(2, 'rice')).rejects.toThrow(ServiceUnavailableException);
      expect(analyzeMeal).not.toHaveBeenCalled();
    });
  });
});
