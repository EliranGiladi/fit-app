import { IsIn, IsInt, Max, Min } from 'class-validator';
import type { WorkoutType } from '@fit/types';
import { WORKOUT_TYPES } from '../../summary/calorie-calculator';

/** What the user did for their workout; calories are computed server-side. */
export class CreateWorkoutDto {
  @IsIn(WORKOUT_TYPES)
  workout_type!: WorkoutType;

  @IsInt()
  @Min(1)
  @Max(1440)
  duration_minutes!: number;
}
