import {
  dailyAllowance,
  deriveGoal,
  estimateCaloriesBurned,
  KCAL_PER_KG,
  MIN_DAILY_ALLOWANCE,
  toKg,
} from './calorie-calculator';

describe('calorie-calculator', () => {
  it('converts pounds to kilograms', () => {
    expect(toKg(154, 'lbs')).toBeCloseTo(69.85, 2);
    expect(toKg(70, 'kg')).toBe(70);
  });

  it('derives goal from current vs target weight', () => {
    expect(deriveGoal(70, 'kg', 75, 'kg')).toBe('gain');
    expect(deriveGoal(70, 'kg', 65, 'kg')).toBe('lose');
    expect(deriveGoal(70, 'kg', 70, 'kg')).toBe('maintain');
  });

  it('computes maintenance allowance when weekly change is 0', () => {
    expect(dailyAllowance(70, 'kg', 70, 'kg', 0, 'kg')).toBe(2100);
  });

  it('computes gain allowance from weekly pace', () => {
    // 50kg current, target 70kg, gain 0.5kg/week
    // maintenance = 50*30 = 1500
    // adjustment = 0.5 * 7700 / 7 = 550
    expect(dailyAllowance(50, 'kg', 70, 'kg', 0.5, 'kg')).toBe(2050);
  });

  it('computes loss allowance from weekly pace', () => {
    // 80kg current, target 70kg, lose 0.5kg/week
    // maintenance = 2400, adjustment = -550
    expect(dailyAllowance(80, 'kg', 70, 'kg', 0.5, 'kg')).toBe(1850);
  });

  it('supports lbs units for weights and pace', () => {
    // 110 lbs current (~49.9kg), target 154 lbs (~69.85kg), gain 1.1 lbs/week (0.5kg)
    const allowance = dailyAllowance(110, 'lbs', 154, 'lbs', 1.1, 'lbs');
    // maintenance ~1497, adjustment ~550 => ~2047
    expect(allowance).toBeGreaterThan(2000);
    expect(allowance).toBeLessThan(2100);
  });

  it('never drops below the safe minimum', () => {
    expect(dailyAllowance(40, 'kg', 30, 'kg', 2, 'kg')).toBe(MIN_DAILY_ALLOWANCE);
  });

  it('returns maintenance when target equals current even if pace > 0', () => {
    expect(dailyAllowance(70, 'kg', 70, 'kg', 1, 'kg')).toBe(2100);
  });

  it('estimates workout burn with the MET formula', () => {
    expect(estimateCaloriesBurned(70, 'kg', 'cardio', 30)).toBe(257);
    expect(estimateCaloriesBurned(70, 'kg', 'walking', 30)).toBe(129);
  });

  it('estimates workout burn for lbs input', () => {
    expect(estimateCaloriesBurned(154, 'lbs', 'walking', 30)).toBe(128);
  });

  it('exposes kcal per kg constant', () => {
    expect(KCAL_PER_KG).toBe(7700);
  });
});