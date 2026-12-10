import { describe, expect, it } from 'vitest';
import { calculateSavingsPlan } from './savingsPlan';

const DECEMBER_2026 = { year: 2026, month: 11 };

describe('calculateSavingsPlan', () => {
  it('divides the total amount by the number of months until the goal', () => {
    const plan = calculateSavingsPlan(25000, { year: 2030, month: 11 }, DECEMBER_2026);
    expect(plan.months).toBe(48);
    expect(plan.monthlyAmount).toBeCloseTo(520.833, 3);
  });

  it('needs the whole amount in one deposit when the goal is next month', () => {
    expect(calculateSavingsPlan(1200, { year: 2027, month: 0 }, DECEMBER_2026)).toEqual({
      months: 1,
      monthlyAmount: 1200,
    });
  });

  it('never divides by zero or a negative month count', () => {
    expect(calculateSavingsPlan(1200, DECEMBER_2026, DECEMBER_2026).months).toBe(1);
  });
});
