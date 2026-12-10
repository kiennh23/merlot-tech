import { monthsBetween, type YearMonth } from './yearMonth';

export interface SavingsPlan {
  /** Number of monthly deposits until the goal month. */
  months: number;
  /** Amount to deposit each month. */
  monthlyAmount: number;
}

/**
 * Monthly amount = total amount / total months, where total months is the number of
 * months from the current month to the goal month (e.g. Dec 2026 -> Dec 2027 = 12).
 */
export function calculateSavingsPlan(
  totalAmount: number,
  reachDate: YearMonth,
  currentMonth: YearMonth,
): SavingsPlan {
  const months = Math.max(monthsBetween(currentMonth, reachDate), 1);
  return { months, monthlyAmount: totalAmount / months };
}
