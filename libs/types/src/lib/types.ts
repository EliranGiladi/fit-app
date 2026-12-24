export type UserRole = 'admin' | 'user';

export type WeightUnit = 'kg' | 'lbs';

export type FitnessGoal = 'lose' | 'maintain' | 'gain';

export type WorkoutType = 'walking' | 'cardio' | 'strength' | 'hiit' | 'yoga';

/** Login / signup form payload */
export interface IUser {
  email: string;
  password: string;
}

/** User as returned by the API (snake_case wire names) */
export interface UserOut {
  id: number;
  email: string;
  user_role: UserRole;
}

/** Payload carried by the access-token JWT / request user */
export interface TokenPayload {
  userId: number;
  role: UserRole;
}

/** Profile form payload: current weight + target + weekly pace */
export interface IProfile {
  weight: number;
  weight_unit: WeightUnit;
  target_weight: number;
  target_weight_unit: WeightUnit;
  weekly_change: number;
  weekly_change_unit: WeightUnit;
}

/** Profile as returned by the API (snake_case wire names) */
export interface ProfileOut {
  id: number;
  user_id: number;
  weight: number;
  weight_unit: WeightUnit;
  target_weight: number;
  target_weight_unit: WeightUnit;
  weekly_change: number;
  weekly_change_unit: WeightUnit;
  goal: FitnessGoal;
}

/** Meal form payload: one food item and its calories */
export interface IFoodLog {
  name: string;
  calories: number;
}

/** A logged meal as returned by the API */
export interface FoodLogOut {
  id: number;
  name: string;
  calories: number;
  /** YYYY-MM-DD */
  logged_on: string;
}

/** Workout form payload: what was done + for how long (calories computed by API) */
export interface IWorkout {
  workout_type: WorkoutType;
  duration_minutes: number;
}

/** A logged workout as returned by the API */
export interface WorkoutOut {
  id: number;
  workout_type: WorkoutType;
  duration_minutes: number;
  calories_burned: number;
  /** YYYY-MM-DD */
  performed_on: string;
}

/** Weight entry form payload */
export interface IWeightLog {
  weight: number;
  weight_unit: WeightUnit;
}

/** A logged weight as returned by the API */
export interface WeightLogOut {
  id: number;
  user_id: number;
  weight: number;
  weight_unit: WeightUnit;
  /** YYYY-MM-DD */
  logged_on: string;
}

/** Today's calorie-budget snapshot used by the dashboard */
export interface DailySummary {
  date: string;
  profile: ProfileOut;
  meals: FoodLogOut[];
  workouts: WorkoutOut[];
  calories_consumed: number;
  calories_burned: number;
  daily_allowance: number;
  /** daily_allowance + calories_burned - calories_consumed */
  remaining_calories: number;
}