import { describe, expect, it } from 'vitest';
import { caretPositionFor, countSignificant } from './caret';

/** Simulates an edit: where should the caret land in the reformatted value? */
function caretAfterReformat(rawBeforeCaret: string, formatted: string): number {
  return caretPositionFor(formatted, countSignificant(rawBeforeCaret));
}

describe('countSignificant', () => {
  it('counts digits and the decimal point, ignoring separators and symbols', () => {
    expect(countSignificant('$1,234.5')).toBe(6);
    expect(countSignificant('')).toBe(0);
  });
});

describe('caretPositionFor', () => {
  it('stays after the typed digit when a comma is inserted before it', () => {
    // "100|" + "0" -> raw "1000|" -> formatted "1,000|"
    expect(caretAfterReformat('1000', '1,000')).toBe(5);
  });

  it('stays in the middle when typing inside the number', () => {
    // "1,0|00" + "5" -> raw "1,05|00" -> formatted "10,5|00"
    expect(caretAfterReformat('1,05', '10,500')).toBe(4);
  });

  it('stays put when a comma disappears after deleting a digit', () => {
    // "1,0|00" backspace -> raw "1,|00" -> formatted "1|00"
    expect(caretAfterReformat('1,', '100')).toBe(1);
  });

  it('goes to the start or end at the boundaries', () => {
    expect(caretPositionFor('1,000', 0)).toBe(0);
    expect(caretPositionFor('1,000', 4)).toBe(5);
    expect(caretPositionFor('1,000', 99)).toBe(5);
  });
});
