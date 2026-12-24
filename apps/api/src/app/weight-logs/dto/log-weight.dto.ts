import { IsIn, IsNumber, Max, Min } from 'class-validator';
import type { WeightUnit } from '@fit/types';
import { WEIGHT_UNITS } from '../../summary/calorie-calculator';

/** A single weight measurement for a day. */
export class LogWeightDto {
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(20)
  @Max(500)
  weight!: number;

  @IsIn(WEIGHT_UNITS)
  weight_unit!: WeightUnit;
}
