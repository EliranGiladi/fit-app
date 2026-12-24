import type { FitnessGoal, WeightUnit, WorkoutType } from '@fit/types';

/** Rough daily maintenance energy per kg of body weight (light activity). */
export const MAINTENANCE_KCAL_PER_KG = 30;

/** Approximate kcal stored in 1 kg of body weight change. */
export const KCAL_PER_KG = 7700;

/** Never suggest eating less than this, regardless of weight/goal. */
export const MIN_DAILY_ALLOWANCE = 1000;

/** Metabolic equivalent of task (MET) by workout type. */
export const MET_BY_WORKOUT: Record<WorkoutType, number> = {
  walking: 3.5,
  cardio: 7,
  strength: 5,
  hiit: 9,
  yoga: 3,
};

export const WEIGHT_UNITS: WeightUnit[] = ['kg', 'lbs'];
export const WORKOUT_TYPES: WorkoutType[] = ['walking', 'cardio', 'strength', 'hiit', 'yoga'];

const LB_TO_KG = 0.45359237;

export function toKg(weight: number, unit: WeightUnit): number {
  return unit === 'kg' ? weight : weight * LB_TO_KG;
}

export function deriveGoal(
  currentWeight: number,
  currentUnit: WeightUnit,
  targetWeight: number,
  targetUnit: WeightUnit,
): FitnessGoal {
  const currentKg = toKg(currentWeight, currentUnit);
  const targetKg = toKg(targetWeight, targetUnit);
  if (targetKg > currentKg + 0.001) return 'gain';
  if (targetKg < currentKg - 0.001) return 'lose';
  return 'maintain';
}

/**
 * Daily calorie allowance based on current weight, target weight and weekly pace.
 * pace is the magnitude of weight change per week in the given unit.
 * Direction is inferred from target vs current.
 */
export function dailyAllowance(
  currentWeight: number,
  currentUnit: WeightUnit,
  targetWeight: number,
  targetUnit: WeightUnit,
  weeklyChange: number,
  weeklyChangeUnit: WeightUnit,
): number {
  const currentKg = toKg(currentWeight, currentUnit);
  const targetKg = toKg(targetWeight, targetUnit);
  const paceKg = Math.abs(toKg(weeklyChange, weeklyChangeUnit));

  let direction = 0;
  if (targetKg > currentKg + 0.001) direction = 1;
  else if (targetKg < currentKg - 0.001) direction = -1;

  const maintenance = currentKg * MAINTENANCE_KCAL_PER_KG;
  const dailyAdjustment = direction * ((paceKg * KCAL_PER_KG) / 7);
  return Math.max(MIN_DAILY_ALLOWANCE, Math.round(maintenance + dailyAdjustment));
}

/**
 * Calories burned by a workout: MET * 3.5 * body weight (kg) / 200 per minute.
 */
export function estimateCaloriesBurned(
  weight: number,
  unit: WeightUnit,
  workoutType: WorkoutType,
  minutes: number,
): number {
  const kg = toKg(weight, unit);
  return Math.round(((MET_BY_WORKOUT[workoutType] * 3.5 * kg) / 200) * minutes);
}