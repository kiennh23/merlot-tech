import { useId, type KeyboardEvent } from 'react';
import chevronLeftIcon from '../assets/chevron-left.svg';
import chevronRightIcon from '../assets/chevron-right.svg';
import {
  addMonths,
  formatMonth,
  formatYearMonth,
  monthsBetween,
  type YearMonth,
} from '../lib/yearMonth';

interface MonthPickerProps {
  name: string;
  label: string;
  value: YearMonth;
  /** Earliest selectable month (inclusive). */
  min: YearMonth;
  onChange: (value: YearMonth) => void;
}

const toInputValue = ({ year, month }: YearMonth) => `${year}-${String(month + 1).padStart(2, '0')}`;

const arrowButtonClass =
  'flex h-full w-12 shrink-0 items-center justify-center enabled:cursor-pointer enabled:hover:bg-blue-gray-10 disabled:opacity-30';

/**
 * Month stepper exposed as an ARIA spinbutton: focus it and use Left/Right arrows,
 * or click the chevrons. Months before `min` can't be selected.
 */
export function MonthPicker({ name, label, value, min, onChange }: MonthPickerProps) {
  const labelId = useId();
  const canGoBack = monthsBetween(min, value) > 0;

  const step = (delta: number) => {
    if (delta < 0 && !canGoBack) return;
    onChange(addMonths(value, delta));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <span id={labelId} className="text-xs leading-normal sm:text-sm">
        {label}
      </span>
      <div className="flex h-14 items-center overflow-hidden rounded border border-blue-gray-50 bg-white focus-within:border-brand-primary">
        <button
          type="button"
          tabIndex={-1}
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => step(-1)}
          className={arrowButtonClass}
        >
          <img src={chevronLeftIcon} alt="" width={24} height={24} />
        </button>
        <div
          role="spinbutton"
          tabIndex={0}
          aria-labelledby={labelId}
          aria-valuenow={monthsBetween(min, value)}
          aria-valuemin={0}
          aria-valuetext={formatYearMonth(value)}
          onKeyDown={handleKeyDown}
          className="flex flex-1 cursor-default flex-col items-center text-sm leading-normal outline-none select-none sm:text-base"
        >
          <span className="font-semibold">{formatMonth(value)}</span>
          <span className="text-blue-gray-400">{value.year}</span>
        </div>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Next month"
          onClick={() => step(1)}
          className={arrowButtonClass}
        >
          <img src={chevronRightIcon} alt="" width={24} height={24} />
        </button>
      </div>
      <input type="hidden" name={name} value={toInputValue(value)} />
    </div>
  );
}
