import type { FitnessGoal, WorkoutType } from '@fit/types';

export const GOAL_OPTIONS: { value: FitnessGoal; label: string }[] = [
    { value: 'lose', label: 'Lose weight' },
    { value: 'maintain', label: 'Maintain weight' },
    { value: 'gain', label: 'Gain weight' },
];

export const WORKOUT_TYPE_OPTIONS: { value: WorkoutType; label: string }[] = [
    { value: 'walking', label: 'Walking' },
    { value: 'cardio', label: 'Cardio' },
    { value: 'strength', label: 'Strength training' },
    { value: 'hiit', label: 'HIIT' },
    { value: 'yoga', label: 'Yoga' },
];

export const DASHBOARD_CONSTANTS = {
    title: 'Today\'s dashboard',
    subtitle: 'Your allowance, your meals, your workouts — all in one place.',
    loading: 'Loading your day...',
    loadError: 'Could not load your summary. Please refresh the page.',
    workoutTypeLabel: (type: WorkoutType): string =>
        WORKOUT_TYPE_OPTIONS.find((option) => option.value === type)?.label ?? type,
    summary: {
        allowance: 'Daily allowance',
        consumed: 'Eaten',
        burned: 'Burned',
        remaining: 'Remaining today',
        over: 'Over budget by',
        unit: 'kcal'
    },
    profile: {
        title: 'Your profile',
        subtitle: 'Weight and goal drive your daily allowance.',
        weightLabel: 'Current weight',
        unitLabel: 'Unit',
        goalLabel: 'Goal',
        save: 'Update budget',
        saved: 'Profile updated'
    },
    meals: {
        title: 'Meals',
        subtitle: 'Log every item you eat — we add up the calories.',
        nameLabel: 'Food item',
        namePlaceholder: 'e.g. Greek yogurt with berries',
        caloriesLabel: 'Calories',
        caloriesPlaceholder: 'e.g. 180',
        add: 'Add meal',
        added: 'Meal added',
        removed: 'Meal removed',
        removeError: 'Could not remove meal',
        empty: 'Nothing logged yet today.',
        total: 'Total eaten'
    },
    workouts: {
        title: 'Workouts',
        subtitle: 'Tell us if you worked out and for how long — we estimate the burn.',
        typeLabel: 'Workout',
        durationLabel: 'Duration (minutes)',
        durationPlaceholder: 'e.g. 30',
        add: 'Log workout',
        added: 'Workout logged',
        removed: 'Workout removed',
        removeError: 'Could not remove workout',
        empty: 'No workouts logged yet today.',
        total: 'Total burned'
    }
}
