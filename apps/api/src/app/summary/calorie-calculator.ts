import type { FitnessGoal, WeightUnit, WorkoutType } from '@fit/types';

/** Rough daily maintenance energy per kg of body weight (light activity). */
export const MAINTENANCE_KCAL_PER_KG = 30;

/** Calorie budget shift from maintenance for each goal. */
export const GOAL_ADJUSTMENT_KCAL: Record<FitnessGoal, number> = {
  lose: -500,
  maintain: 0,
  gain: 500,
};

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

export const GOALS: FitnessGoal[] = ['lose', 'maintain', 'gain'];
export const WEIGHT_UNITS: WeightUnit[] = ['kg', 'lbs'];
export const WORKOUT_TYPES: WorkoutType[] = ['walking', 'cardio', 'strength', 'hiit', 'yoga'];

const LB_TO_KG = 0.45359237;

export function toKg(weight: number, unit: WeightUnit): number {
  return unit === 'kg' ? weight : weight * LB_TO_KG;
}

/**
 * Daily calorie allowance: maintenance (weight-based estimate) shifted by the
 * goal (deficit / neutral / surplus), floored at a safe minimum.
 */
export function dailyAllowance(weight: number, unit: WeightUnit, goal: FitnessGoal): number {
  const maintenance = toKg(weight, unit) * MAINTENANCE_KCAL_PER_KG;
  return Math.max(MIN_DAILY_ALLOWANCE, Math.round(maintenance + GOAL_ADJUSTMENT_KCAL[goal]));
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
