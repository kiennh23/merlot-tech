import { describe, expect, it } from 'vitest';
import { addMonths, formatYearMonth, fromDate, monthsBetween } from './yearMonth';

describe('addMonths', () => {
  it('rolls over year boundaries in both directions', () => {
    expect(addMonths({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 });
    expect(addMonths({ year: 2027, month: 0 }, -1)).toEqual({ year: 2026, month: 11 });
    expect(addMonths({ year: 2026, month: 11 }, 48)).toEqual({ year: 2030, month: 11 });
  });
});

describe('monthsBetween', () => {
  it('counts whole months across years', () => {
    expect(monthsBetween({ year: 2026, month: 11 }, { year: 2027, month: 11 })).toBe(12);
    expect(monthsBetween({ year: 2026, month: 11 }, { year: 2027, month: 0 })).toBe(1);
    expect(monthsBetween({ year: 2027, month: 0 }, { year: 2026, month: 11 })).toBe(-1);
  });
});

describe('fromDate / formatYearMonth', () => {
  it('ignores the day of the month', () => {
    expect(fromDate(new Date(2026, 11, 31))).toEqual({ year: 2026, month: 11 });
    expect(formatYearMonth({ year: 2021, month: 9 })).toBe('October 2021');
  });
});
