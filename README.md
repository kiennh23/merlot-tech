# Origin – Saving Goal Plan Simulation

The "Buy a house" savings plan simulation screen.
Enter a **Total amount** and a **Reach goal by** month, and the **Monthly amount** recalculates live.

## Getting started

Requires Node 20+.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # Vitest in watch mode
npm run test:run   # single run (CI)
npm run build      # type-check + production build
npm run lint
```

## Stack

- **React + TypeScript + Vite**
- **Tailwind CSS v4**: the Figma tokens (colors, fonts, shadow) live in `src/index.css` under `@theme`
- **Vitest + React Testing Library + user-event** for tests

## Project structure

```
src/
├── lib/                       Pure, framework-free business logic (unit tested)
│   ├── money.ts               sanitize / format / parse money values
│   ├── caret.ts               keeps the caret in place when the amount is reformatted
│   ├── yearMonth.ts           month arithmetic without Date/timezone pitfalls
│   └── savingsPlan.ts         monthly amount = total / months
├── components/
│   ├── SavingGoalForm.tsx     the card: owns the state and wires everything together
│   ├── MoneyInput.tsx         "amount" input: numbers only, live 3,500.45 formatting
│   ├── MonthPicker.tsx        "reachDate" stepper: future months only, ←/→ keys
│   ├── MonthlyAmountSummary.tsx
│   └── Modal.tsx              native <dialog> wrapper
├── assets/                    SVGs exported from Figma
└── App.tsx                    page layout (navbar + title + card)
```

All the calculation logic is pure functions in `lib/`, so it can be tested without rendering anything. The components only handle input and display.

## Business rules and decisions

| Rule | Implementation |
|---|---|
| Amount allows only numbers | Every change (typing or pasting) is sanitized to digits plus one `.` with at most 2 decimals. The caret is kept in place while commas are re-inserted. `inputMode="decimal"` opens the numeric keypad on mobile. |
| Amount is formatted as money | `3500.45` is shown as `3,500.45` |
| Only future months | The earliest selectable month is next month, and the "previous" chevron is disabled there |
| Arrow buttons and keys | The chevrons step one month at a time. When the picker is focused, `←` / `→` do the same. |
| Monthly amount | `total amount / months`, where months is the number of months from the current month to the goal month (Dec 2026 → Dec 2027 = 12). Shown with cents (`$520.83`), as in the Figma file. |
| Confirm | Opens a modal summarizing the goal, total, date and monthly deposit. Disabled while the amount is 0. |

### Assumptions

- **Mockup typo:** the mockup's breakdown text says "by October 2020" while the picker shows October 2021. The text here always follows the selected month.
- **Initial state** reproduces the mockup numbers: $25,000 over 48 months = $520.83.
- **Rounding:** the monthly amount is rounded to the nearest cent for display only; the calculation itself is exact.
- **"Current month"** is read once when the app loads and passed into the form as a prop, which keeps tests deterministic.
- **Known limitation:** because the current month is read only once, a page left open across a month boundary still allows the month that has just become the current one. Reloading the page fixes it.
- **Amount limit:** at most 10 integer digits ($9,999,999,999.99), so every value stays exact as a JavaScript number.

## Accessibility

- The amount input has a real `<label>`.
- The month picker is an ARIA `spinbutton` with a readable `aria-valuetext` (for example "October 2027"). The chevrons are mouse helpers and are skipped in the tab order, so keyboard users get a single tab stop and use the arrow keys.
- The monthly amount is an `aria-live` region, so screen readers announce the new value after each change.
- The modal uses the native `<dialog>` with `showModal()`, which provides focus trapping, an inert background, Escape to close and focus restoration.
- Each form field submits under the recommended name: `amount` and `reachDate` (the latter as `YYYY-MM`).

## Tests

- **Unit tests** (`src/lib/*.test.ts`): sanitizing and formatting edge cases (pasted symbols, several dots, leading zeros, more than 2 decimals), month arithmetic across year boundaries, and the plan calculation including the minimum of one month.
- **Integration tests** (`SavingGoalForm.test.tsx`): drive the screen the way a user would, by label and role:
  - typing invalid characters
  - live recalculation
  - stepping with the buttons and with the keyboard
  - being blocked from past months
  - the Confirm modal
