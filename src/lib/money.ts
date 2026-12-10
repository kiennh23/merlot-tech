const MAX_DECIMALS = 2;
/** Up to $9,999,999,999.99 — well within the range a JS number represents exactly. */
const MAX_INTEGER_DIGITS = 10;

/**
 * Turns whatever the user typed or pasted into a canonical numeric string:
 * digits only, at most one decimal point, at most two decimals, at most ten
 * integer digits, no leading zeros.
 * e.g. "$3,5a00.456" -> "3500.45"
 */
export function sanitizeAmount(input: string): string {
  const cleaned = input.replace(/[^\d.]/g, '');
  const [rawInteger, ...rest] = cleaned.split('.');
  const integer = rawInteger.replace(/^0+(?=\d)/, '').slice(0, MAX_INTEGER_DIGITS);

  if (rest.length === 0) return integer;

  const decimals = rest.join('').slice(0, MAX_DECIMALS);
  return `${integer || '0'}.${decimals}`;
}

/** Adds thousands separators to a sanitized amount, keeping a trailing "." while typing. "3500.45" -> "3,500.45" */
export function formatAmount(value: string): string {
  const [integer, decimals] = value.split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decimals === undefined ? grouped : `${grouped}.${decimals}`;
}

export function parseAmount(value: string): number {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

const withCents = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const withOptionalCents = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** "$520.83" — always two decimals, used for the monthly amount. */
export function formatCurrency(value: number): string {
  return withCents.format(value);
}

/** "$25,000" or "$3,500.45" — cents only when present, used to echo back the goal the user typed. */
export function formatGoalAmount(value: number): string {
  return withOptionalCents.format(value);
}
