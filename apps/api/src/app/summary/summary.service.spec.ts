import { Test } from '@nestjs/testing';
import { SummaryService } from './summary.service';
import { ProfileService } from '../profile/profile.service';
import { FoodLogsService } from '../food-logs/food-logs.service';
import { WorkoutsService } from '../workouts/workouts.service';
import { todayIso } from '../config/date.util';

describe('SummaryService', () => {
  let service: SummaryService;
  let profileService: { getOrCreate: jest.Mock };
  let foodLogsService: { findForDay: jest.Mock };
  let workoutsService: { findForDay: jest.Mock };

  beforeEach(async () => {
    profileService = {
      getOrCreate: jest.fn().mockResolvedValue({
        id: 1,
        user_id: 2,
        weight: 70,
        weight_unit: 'kg',
        goal: 'maintain',
      }),
    };
    foodLogsService = {
      findForDay: jest.fn().mockResolvedValue([
        { id: 1, name: 'Oats', calories: 500, logged_on: '2026-01-05' },
        { id: 2, name: 'Pasta', calories: 700, logged_on: '2026-01-05' },
      ]),
    };
    workoutsService = {
      findForDay: jest.fn().mockResolvedValue([
        {
          id: 1,
          workout_type: 'cardio',
          duration_minutes: 30,
          calories_burned: 257,
          performed_on: '2026-01-05',
        },
      ]),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        SummaryService,
        { provide: ProfileService, useValue: profileService },
        { provide: FoodLogsService, useValue: foodLogsService },
        { provide: WorkoutsService, useValue: workoutsService },
      ],
    }).compile();

    service = moduleRef.get(SummaryService);
  });

  it('aggregates today: allowance + burned - consumed', async () => {
    const summary = await service.getToday(2);

    expect(summary).toEqual({
      date: todayIso(),
      profile: {
        id: 1,
        user_id: 2,
        weight: 70,
        weight_unit: 'kg',
        goal: 'maintain',
      },
      meals: [
        { id: 1, name: 'Oats', calories: 500, logged_on: '2026-01-05' },
        { id: 2, name: 'Pasta', calories: 700, logged_on: '2026-01-05' },
      ],
      workouts: [
        {
          id: 1,
          workout_type: 'cardio',
          duration_minutes: 30,
          calories_burned: 257,
          performed_on: '2026-01-05',
        },
      ],
      calories_consumed: 1200,
      calories_burned: 257,
      daily_allowance: 2100,
      // 2100 allowance + 257 burned - 1200 eaten
      remaining_calories: 1157,
    });
  });

  it('returns zeros when nothing was logged yet', async () => {
    foodLogsService.findForDay.mockResolvedValue([]);
    workoutsService.findForDay.mockResolvedValue([]);

    const summary = await service.getToday(2);

    expect(summary.calories_consumed).toBe(0);
    expect(summary.calories_burned).toBe(0);
    expect(summary.remaining_calories).toBe(2100);
  });

  it('applies the goal adjustment to the allowance', async () => {
    profileService.getOrCreate.mockResolvedValue({
      id: 1,
      user_id: 2,
      weight: 70,
      weight_unit: 'kg',
      goal: 'lose',
    });
    foodLogsService.findForDay.mockResolvedValue([]);
    workoutsService.findForDay.mockResolvedValue([]);

    const summary = await service.getToday(2);

    expect(summary.daily_allowance).toBe(1600);
    expect(summary.remaining_calories).toBe(1600);
  });
});
