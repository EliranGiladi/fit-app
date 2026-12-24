import {
  dailyAllowance,
  estimateCaloriesBurned,
  MIN_DAILY_ALLOWANCE,
  toKg,
} from './calorie-calculator';

describe('calorie-calculator', () => {
  it('converts pounds to kilograms', () => {
    expect(toKg(154, 'lbs')).toBeCloseTo(69.85, 2);
    expect(toKg(70, 'kg')).toBe(70);
  });

  it('computes allowance from weight + goal', () => {
    expect(dailyAllowance(70, 'kg', 'maintain')).toBe(2100);
    expect(dailyAllowance(70, 'kg', 'lose')).toBe(1600);
    expect(dailyAllowance(70, 'kg', 'gain')).toBe(2600);
  });

  it('supports lbs input for the allowance', () => {
    // 154 lbs = 69.85 kg -> 2095.6 maintenance
    expect(dailyAllowance(154, 'lbs', 'maintain')).toBe(2096);
  });

  it('never drops the allowance below the safe minimum', () => {
    expect(dailyAllowance(20, 'kg', 'lose')).toBe(MIN_DAILY_ALLOWANCE);
  });

  it('estimates workout burn with the MET formula', () => {
    // cardio MET 7: 7 * 3.5 * 70 / 200 = 8.575 kcal/min * 30 = 257.25
    expect(estimateCaloriesBurned(70, 'kg', 'cardio', 30)).toBe(257);
    // walking MET 3.5: 4.2875 kcal/min * 30 = 128.6
    expect(estimateCaloriesBurned(70, 'kg', 'walking', 30)).toBe(129);
  });

  it('estimates workout burn for lbs input', () => {
    expect(estimateCaloriesBurned(154, 'lbs', 'walking', 30)).toBe(128);
  });
});
