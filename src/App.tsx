import { useState } from 'react';
import logoOrigin from './assets/logo-origin.svg';
import { SavingGoalForm } from './components/SavingGoalForm';
import { fromDate } from './lib/yearMonth';

export default function App() {
  const [currentMonth] = useState(() => fromDate(new Date()));

  return (
    <div className="min-h-screen">
      <header className="flex h-14 items-center bg-white px-4 sm:h-20 sm:px-14">
        <img src={logoOrigin} alt="Origin" width={100} height={32} className="h-6 w-auto sm:h-8" />
      </header>

      <main className="pt-8 pb-16 sm:pt-12">
        <h1 className="px-4 text-center text-lg leading-[1.2] text-brand-primary sm:text-xl">
          Let's plan your <strong className="font-semibold">saving goal</strong>.
        </h1>
        <div className="mx-auto mt-6 w-full sm:max-w-140">
          <SavingGoalForm currentMonth={currentMonth} />
        </div>
      </main>
    </div>
  );
}
