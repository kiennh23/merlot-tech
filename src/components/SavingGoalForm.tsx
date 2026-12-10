import { useState, type FormEvent } from 'react';
import houseIcon from '../assets/house.svg';
import { formatCurrency, formatGoalAmount, parseAmount } from '../lib/money';
import { calculateSavingsPlan } from '../lib/savingsPlan';
import { addMonths, formatYearMonth, type YearMonth } from '../lib/yearMonth';
import { Modal } from './Modal';
import { MoneyInput } from './MoneyInput';
import { MonthPicker } from './MonthPicker';
import { MonthlyAmountSummary } from './MonthlyAmountSummary';

interface SavingGoalFormProps {
  /** The month "now" is in; injected so the screen is deterministic in tests. */
  currentMonth: YearMonth;
}

const DEFAULT_AMOUNT = '25000';
const DEFAULT_MONTHS = 48;

export function SavingGoalForm({ currentMonth }: SavingGoalFormProps) {
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [reachDate, setReachDate] = useState(() => addMonths(currentMonth, DEFAULT_MONTHS));
  const [isConfirmed, setIsConfirmed] = useState(false);

  const totalAmount = parseAmount(amount);
  const { months, monthlyAmount } = calculateSavingsPlan(totalAmount, reachDate, currentMonth);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsConfirmed(true);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        aria-labelledby="goal-title"
        className="rounded-lg bg-white px-6 pt-6 pb-10 shadow-card sm:px-10 sm:pt-8"
      >
        <header className="flex items-center gap-4">
          <img src={houseIcon} alt="" width={64} height={64} className="shrink-0" />
          <div>
            <h2 id="goal-title" className="font-display text-xl leading-[1.2] font-medium sm:text-2xl">
              Buy a house
            </h2>
            <p className="mt-1 text-sm leading-normal text-blue-gray-400 sm:text-base">Saving goal</p>
          </div>
        </header>

        <div className="mt-4 flex flex-col gap-4 sm:mt-6 sm:flex-row">
          <div className="sm:flex-1">
            <MoneyInput id="amount" name="amount" label="Total amount" value={amount} onChange={setAmount} />
          </div>
          <div className="sm:w-48">
            <MonthPicker
              name="reachDate"
              label="Reach goal by"
              value={reachDate}
              min={addMonths(currentMonth, 1)}
              onChange={setReachDate}
            />
          </div>
        </div>

        <div className="mt-6">
          <MonthlyAmountSummary
            monthlyAmount={monthlyAmount}
            months={months}
            totalAmount={totalAmount}
            reachDate={reachDate}
          />
        </div>

        <button
          type="submit"
          disabled={totalAmount <= 0}
          className="-mx-1 mt-8 block h-14 w-[calc(100%+8px)] cursor-pointer rounded-full bg-brand-primary text-base leading-5 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:mx-auto sm:w-80"
        >
          Confirm
        </button>
      </form>

      <Modal open={isConfirmed} title="Your saving goal is set!" onClose={() => setIsConfirmed(false)}>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm sm:text-base">
          <dt className="text-blue-gray-400">Goal</dt>
          <dd className="text-right font-semibold">Buy a house</dd>
          <dt className="text-blue-gray-400">Total amount</dt>
          <dd className="text-right font-semibold">{formatGoalAmount(totalAmount)}</dd>
          <dt className="text-blue-gray-400">Reach goal by</dt>
          <dd className="text-right font-semibold">{formatYearMonth(reachDate)}</dd>
          <dt className="text-blue-gray-400">Monthly deposit</dt>
          <dd className="text-right font-semibold">
            {formatCurrency(monthlyAmount)} × {months}
          </dd>
        </dl>
      </Modal>
    </>
  );
}
