/** A calendar month, independent of day and timezone. `month` is 0-based (0 = January). */
export interface YearMonth {
  year: number;
  month: number;
}

export function fromDate(date: Date): YearMonth {
  return { year: date.getFullYear(), month: date.getMonth() };
}

export function addMonths({ year, month }: YearMonth, delta: number): YearMonth {
  const index = year * 12 + month + delta;
  return { year: Math.floor(index / 12), month: ((index % 12) + 12) % 12 };
}

/** Number of whole months from `from` to `to` (negative if `to` is earlier). */
export function monthsBetween(from: YearMonth, to: YearMonth): number {
  return (to.year - from.year) * 12 + (to.month - from.month);
}

export function formatMonth({ month }: YearMonth): string {
  return new Date(2000, month, 1).toLocaleString('en-US', { month: 'long' });
}

export function formatYearMonth(value: YearMonth): string {
  return `${formatMonth(value)} ${value.year}`;
}
