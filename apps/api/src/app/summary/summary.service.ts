import { Injectable } from '@nestjs/common';
import type { DailySummary } from '@fit/types';
import { todayIso } from '../config/date.util';
import { FoodLogsService } from '../food-logs/food-logs.service';
import { ProfileService } from '../profile/profile.service';
import { WorkoutsService } from '../workouts/workouts.service';
import { dailyAllowance } from './calorie-calculator';

@Injectable()
export class SummaryService {
  constructor(
    private readonly profileService: ProfileService,
    private readonly foodLogsService: FoodLogsService,
    private readonly workoutsService: WorkoutsService,
  ) {}

  /**
   * Everything the dashboard needs for today: profile + calorie allowance,
   * meals, workouts, consumed/burned totals and the remaining budget.
   * Workout burn is credited back: remaining = allowance + burned - consumed.
   */
  async getToday(userId: number): Promise<DailySummary> {
    const date = todayIso();
    const [profile, meals, workouts] = await Promise.all([
      this.profileService.getOrCreate(userId),
      this.foodLogsService.findForDay(userId, date),
      this.workoutsService.findForDay(userId, date),
    ]);

    const caloriesConsumed = meals.reduce((sum, meal) => sum + meal.calories, 0);
    const caloriesBurned = workouts.reduce(
      (sum, workout) => sum + workout.calories_burned,
      0,
    );
    const allowance = dailyAllowance(
      profile.weight,
      profile.weight_unit,
      profile.target_weight,
      profile.target_weight_unit,
      profile.weekly_change,
      profile.weekly_change_unit,
    );

    return {
      date,
      profile,
      meals,
      workouts,
      calories_consumed: caloriesConsumed,
      calories_burned: caloriesBurned,
      daily_allowance: allowance,
      remaining_calories: allowance + caloriesBurned - caloriesConsumed,
    };
  }
}