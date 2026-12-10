/**
 * Helpers to keep the caret in place when an input value is reformatted
 * (e.g. "1000" -> "1,000"). Positions are tracked by counting "significant"
 * characters — digits and "." — which survive formatting unchanged.
 */

const SIGNIFICANT = /[\d.]/;

/** Number of significant characters in `text`. */
export function countSignificant(text: string): number {
  return text.replace(/[^\d.]/g, '').length;
}

/** Caret index in `formatted` that sits right after the `significantBefore`-th significant character. */
export function caretPositionFor(formatted: string, significantBefore: number): number {
  let seen = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (seen === significantBefore) return i;
    if (SIGNIFICANT.test(formatted[i])) seen++;
  }
  return formatted.length;
}
