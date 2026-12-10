import { describe, expect, it } from 'vitest';
import { formatAmount, formatCurrency, formatGoalAmount, parseAmount, sanitizeAmount } from './money';

describe('sanitizeAmount', () => {
  it.each([
    ['3500.45', '3500.45'],
    ['abc', ''],
    ['$3,5a00', '3500'],
    ['12.345', '12.34'],
    ['1.2.3', '1.23'],
    ['007', '7'],
    ['.5', '0.5'],
    ['10.', '10.'],
    ['123456789012', '1234567890'],
    ['123456789012.99', '1234567890.99'],
  ])('turns %j into %j', (input, expected) => {
    expect(sanitizeAmount(input)).toBe(expected);
  });
});

describe('formatAmount', () => {
  it.each([
    ['3500.45', '3,500.45'],
    ['1234567', '1,234,567'],
    ['999', '999'],
    ['1000.', '1,000.'],
    ['', ''],
  ])('formats %j as %j', (input, expected) => {
    expect(formatAmount(input)).toBe(expected);
  });
});

describe('parseAmount', () => {
  it('parses sanitized values and treats empty input as zero', () => {
    expect(parseAmount('3500.45')).toBe(3500.45);
    expect(parseAmount('')).toBe(0);
  });
});

describe('currency display', () => {
  it('always shows cents for the monthly amount', () => {
    expect(formatCurrency(25000 / 48)).toBe('$520.83');
    expect(formatCurrency(2500)).toBe('$2,500.00');
  });

  it('shows cents for the goal only when it has them', () => {
    expect(formatGoalAmount(25000)).toBe('$25,000');
    expect(formatGoalAmount(3500.45)).toBe('$3,500.45');
  });
});
