import { formatCurrency, formatGoalAmount } from '../lib/money';
import { formatYearMonth, type YearMonth } from '../lib/yearMonth';

interface MonthlyAmountSummaryProps {
  monthlyAmount: number;
  months: number;
  totalAmount: number;
  reachDate: YearMonth;
}

export function MonthlyAmountSummary({
  monthlyAmount,
  months,
  totalAmount,
  reachDate,
}: MonthlyAmountSummaryProps) {
  return (
    <section
      aria-label="Monthly amount summary"
      className="overflow-hidden rounded-lg border border-blue-gray-50"
    >
      <div className="flex items-center justify-between gap-4 px-6 py-6 sm:px-8 sm:pb-[15px]">
        <h3 className="text-lg leading-[1.2] sm:text-xl">Monthly amount</h3>
        <p
          data-testid="monthly-amount"
          aria-live="polite"
          className="font-display text-2xl leading-[1.2] font-medium whitespace-nowrap text-brand-secondary sm:text-[32px]"
        >
          {formatCurrency(monthlyAmount)}
        </p>
      </div>
      <p className="bg-blue-gray-10 px-8 py-6 text-center text-xs leading-4 text-[#1c1e1f] sm:text-left">
        You’re planning{' '}
        <strong className="font-semibold">
          {months} monthly {months === 1 ? 'deposit' : 'deposits'}
        </strong>{' '}
        to reach your{' '}
        <strong className="font-semibold">{formatGoalAmount(totalAmount)}</strong> goal by{' '}
        <strong className="font-semibold">{formatYearMonth(reachDate)}.</strong>
      </p>
    </section>
  );
}
