"use client";

import React from "react";
import { ChevronDown, X } from "lucide-react";

interface GettingStartedGuideProps {
  hasSampleStartingBalance: boolean;
  onAddTransaction: () => void;
  onCreateScenario: () => void;
  onDismiss: () => void;
}

export function GettingStartedGuide({
  hasSampleStartingBalance,
  onAddTransaction,
  onCreateScenario,
  onDismiss,
}: GettingStartedGuideProps) {
  return (
    <section id="getting-started-guide" aria-labelledby="getting-started-title" className="onboarding-guide">
      <details className="onboarding-details group">
      <summary className="onboarding-summary">
        <span className="onboarding-label">
          <span id="getting-started-title" className="onboarding-title">Get started</span>
          <span className="onboarding-count">3 steps</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-180"
        />
      </summary>

      <div className="pt-3">
        <p className="mb-3 text-xs leading-relaxed text-zinc-400">
          Track real activity, try a separate scenario, then compare before applying it.
        </p>
        {hasSampleStartingBalance && (
          <p className="mb-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs leading-relaxed text-amber-200">
            <span className="mr-1.5 rounded bg-amber-500/10 px-1.5 py-0.5 text-xs font-semibold  text-amber-300">
              Sample data
            </span>
            The main ledger starts with a sample balance of $1,000. If this is not your balance,
            undo “Starting Balance” in the transaction history, then enter your current balance.
          </p>
        )}

        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <li className="flex min-w-0 flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
            <div className="flex items-start gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-mono font-semibold text-emerald-300">
                1
              </span>
              <div className="min-w-0">
                <h3 className="text-xs font-semibold text-zinc-100">Record real income and expenses</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Add real transactions to <strong className="font-medium text-zinc-300">main</strong>, your primary ledger.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onAddTransaction}
              className="mt-3 text-left text-xs font-medium text-emerald-300 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              Go to income and expenses
            </button>
          </li>

          <li className="flex min-w-0 flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
            <div className="flex items-start gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-xs font-mono font-semibold text-indigo-300">
                2
              </span>
              <div className="min-w-0">
                <h3 className="text-xs font-semibold text-zinc-100">Try a what-if scenario</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Test planned income or expenses in a <strong className="font-medium text-zinc-300">scenario</strong> without changing your main ledger.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onCreateScenario}
              className="mt-3 text-left text-xs font-medium text-indigo-300 hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              Create a scenario
            </button>
          </li>

          <li className="flex min-w-0 flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
            <div className="flex items-start gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/10 text-xs font-mono font-semibold text-sky-300">
                3
              </span>
              <div className="min-w-0">
                <h3 className="text-xs font-semibold text-zinc-100">Compare, then decide</h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Select a scenario on the left to compare it with main. Choose Merge when you are ready to apply it.
                </p>
              </div>
            </div>
            <a
              href="#runway-chart"
              className="mt-3 text-left text-xs font-medium text-sky-300 hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              View the forecast
            </a>
          </li>
        </ol>
      </div>
      </details>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Hide getting started guide"
        title="Hide getting started guide"
        className="onboarding-dismiss"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
    </section>
  );
}
