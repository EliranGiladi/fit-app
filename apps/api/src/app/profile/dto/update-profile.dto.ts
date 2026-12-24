import { IsIn, IsNumber, Max, Min } from 'class-validator';
import type { WeightUnit } from '@fit/types';
import { WEIGHT_UNITS } from '../../summary/calorie-calculator';

/** Body settings used to compute the daily calorie budget. */
export class UpdateProfileDto {
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(20)
  @Max(500)
  weight!: number;

  @IsIn(WEIGHT_UNITS)
  weight_unit!: WeightUnit;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(20)
  @Max(500)
  target_weight!: number;

  @IsIn(WEIGHT_UNITS)
  target_weight_unit!: WeightUnit;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(3)
  weekly_change!: number;

  @IsIn(WEIGHT_UNITS)
  weekly_change_unit!: WeightUnit;
}