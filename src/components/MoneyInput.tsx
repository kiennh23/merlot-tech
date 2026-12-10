import { useLayoutEffect, useRef, type ChangeEvent } from 'react';
import dollarSignIcon from '../assets/dollar-sign.svg';
import { caretPositionFor, countSignificant } from '../lib/caret';
import { formatAmount, sanitizeAmount } from '../lib/money';

interface MoneyInputProps {
  id: string;
  name: string;
  label: string;
  /** Sanitized numeric string, e.g. "3500.45". */
  value: string;
  onChange: (value: string) => void;
}

export function MoneyInput({ id, name, label, value, onChange }: MoneyInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaret = useRef<number | null>(null);
  const formatted = formatAmount(value);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (input && pendingCaret.current !== null && document.activeElement === input) {
      const position = caretPositionFor(formatted, pendingCaret.current);
      input.setSelectionRange(position, position);
    }
    pendingCaret.current = null;
  }, [formatted]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value: raw, selectionStart } = event.target;
    pendingCaret.current = countSignificant(raw.slice(0, selectionStart ?? raw.length));
    onChange(sanitizeAmount(raw));
  };

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs leading-normal sm:text-sm">
        {label}
      </label>
      <div className="flex h-14 items-center gap-2 rounded border border-blue-gray-50 bg-white pl-3 pr-4 focus-within:border-brand-primary">
        <img src={dollarSignIcon} alt="" width={24} height={24} className="shrink-0" />
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={formatted}
          onChange={handleChange}
          className="w-full min-w-0 bg-transparent font-display text-xl leading-[1.2] font-medium text-blue-gray-600 outline-none sm:text-2xl"
        />
      </div>
    </div>
  );
}
