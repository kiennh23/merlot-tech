import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { SavingGoalForm } from './SavingGoalForm';

// Fixed "now" so month maths are deterministic: December 2026.
const CURRENT_MONTH = { year: 2026, month: 11 };

function setup() {
  const user = userEvent.setup();
  render(<SavingGoalForm currentMonth={CURRENT_MONTH} />);
  return {
    user,
    amountInput: screen.getByLabelText('Total amount') as HTMLInputElement,
    reachDate: screen.getByRole('spinbutton', { name: 'Reach goal by' }),
    previousMonth: screen.getByRole('button', { name: 'Previous month' }),
    nextMonth: screen.getByRole('button', { name: 'Next month' }),
    monthlyAmount: () => screen.getByTestId('monthly-amount').textContent,
    summary: () => screen.getByRole('region', { name: 'Monthly amount summary' }).textContent,
  };
}

describe('SavingGoalForm', () => {
  it('starts with the mockup scenario: $25,000 over 48 months', () => {
    const { amountInput, reachDate, monthlyAmount, summary } = setup();

    expect(amountInput).toHaveValue('25,000');
    expect(reachDate).toHaveAccessibleName('Reach goal by');
    expect(reachDate).toHaveAttribute('aria-valuetext', 'December 2030');
    expect(monthlyAmount()).toBe('$520.83');
    expect(summary()).toContain('You’re planning 48 monthly deposits to reach your $25,000 goal by December 2030.');
  });

  describe('Total amount', () => {
    it('ignores anything that is not a number and formats as money', async () => {
      const { user, amountInput } = setup();

      await user.clear(amountInput);
      await user.type(amountInput, 'a3b500.4x5');

      expect(amountInput).toHaveValue('3,500.45');
    });

    it('keeps at most two decimals', async () => {
      const { user, amountInput } = setup();

      await user.clear(amountInput);
      await user.type(amountInput, '10.999');

      expect(amountInput).toHaveValue('10.99');
    });

    it('recalculates the monthly amount as the user types', async () => {
      const { user, amountInput, monthlyAmount } = setup();

      await user.clear(amountInput);
      await user.type(amountInput, '4800');

      expect(monthlyAmount()).toBe('$100.00');
    });

    it('disables Confirm while there is no amount to save', async () => {
      const { user, amountInput } = setup();

      await user.clear(amountInput);

      expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled();
    });
  });

  describe('Reach goal by', () => {
    it('moves month by month with the arrow buttons and recalculates', async () => {
      const { user, reachDate, previousMonth, nextMonth, monthlyAmount, summary } = setup();

      await user.click(nextMonth);
      expect(reachDate).toHaveAttribute('aria-valuetext', 'January 2031');
      expect(summary()).toContain('49 monthly deposits');

      await user.click(previousMonth);
      await user.click(previousMonth);
      expect(reachDate).toHaveAttribute('aria-valuetext', 'November 2030');
      expect(summary()).toContain('47 monthly deposits');
      expect(monthlyAmount()).toBe('$531.91');
    });

    it('moves with Left/Right arrow keys when focused', async () => {
      const { user, reachDate } = setup();

      await user.tab(); // amount
      await user.tab(); // month picker (chevron buttons are skipped)
      expect(reachDate).toHaveFocus();

      await user.keyboard('{ArrowRight}{ArrowRight}');
      expect(reachDate).toHaveAttribute('aria-valuetext', 'February 2031');

      await user.keyboard('{ArrowLeft}');
      expect(reachDate).toHaveAttribute('aria-valuetext', 'January 2031');
    });

    it('only allows future months', async () => {
      const { user, reachDate, previousMonth, summary } = setup();

      // Walk back from 48 months ahead to the earliest allowed month, then try to go further.
      reachDate.focus();
      await user.keyboard('{ArrowLeft>50/}');

      expect(reachDate).toHaveAttribute('aria-valuetext', 'January 2027');
      expect(previousMonth).toBeDisabled();
      expect(summary()).toContain('1 monthly deposit ');
    });
  });

  describe('Confirm', () => {
    it('shows a modal summarising the plan, which can be closed', async () => {
      const { user, amountInput, nextMonth } = setup();

      await user.clear(amountInput);
      await user.type(amountInput, '12000');
      await user.click(nextMonth);
      await user.click(screen.getByRole('button', { name: 'Confirm' }));

      const dialog = screen.getByRole('dialog', { name: 'Your saving goal is set!' });
      expect(within(dialog).getByText('$12,000')).toBeInTheDocument();
      expect(within(dialog).getByText('January 2031')).toBeInTheDocument();
      expect(within(dialog).getByText('$244.90 × 49')).toBeInTheDocument();

      await user.click(within(dialog).getByRole('button', { name: 'Done' }));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
