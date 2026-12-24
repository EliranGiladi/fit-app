import { IsIn, IsNumber, Max, Min } from 'class-validator';
import type { FitnessGoal, WeightUnit } from '@fit/types';
import { GOALS, WEIGHT_UNITS } from '../../summary/calorie-calculator';

/** Body settings used to compute the daily calorie budget. */
export class UpdateProfileDto {
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(20)
  @Max(500)
  weight!: number;

  @IsIn(WEIGHT_UNITS)
  weight_unit!: WeightUnit;

  @IsIn(GOALS)
  goal!: FitnessGoal;
}
