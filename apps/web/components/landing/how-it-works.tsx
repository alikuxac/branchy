"use client";
import { useState } from "react";

interface Step {
  step: string;
  command: string;
  title: string;
  description: string;
  details: string[];
}

const STEPS: Step[] = [
  {
    step: "01",
    command: "main / Add income or expense",
    title: "Record your main ledger",
    description:
      "Enter income and expenses in main. Each entry becomes a transaction in your ledger history.",
    details: [
      "Enter transactions manually",
      "Keep a history of income and expenses",
      "Undo an entry with a counter-transaction",
    ],
  },
  {
    step: "02",
    command: "main → scenario/car-lease",
    title: "Fork a spending scenario",
    description:
      "Create a branch for a car lease, a trip, or a break from work. Add projected transactions to test the plan.",
    details: [
      "Start from main or a transaction checkpoint",
      "Keep projected entries in their own branch",
      "Leave main unchanged while you compare",
    ],
  },
  {
    step: "03",
    command: "scenario/car-lease ↔ main / Compare",
    title: "Compare the two timelines",
    description:
      "Compare the scenario with main. Review the balance difference, cash-flow forecast, and reserve warnings.",
    details: [
      "See the transactions unique to each branch",
      "Compare projected cash-flow curves",
      "Check when a plan reaches the reserve threshold",
    ],
  },
  {
    step: "04",
    command: "scenario/car-lease → main / Merge",
    title: "Merge or discard the plan",
    description:
      "When you choose a plan, merge its transactions into main. Delete a scenario you no longer need.",
    details: [
      "Review the comparison before merging",
      "Merging changes the main ledger",
      "Ledger entries do not move money or contact a bank",
    ],
  },
];

export function HowItWorks() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = STEPS[activeStepIndex];
  const titles = ["Record your main ledger", "Fork a spending scenario", "Compare the two timelines", "Merge or discard the plan"];
  return <section id="how-it-works" className="landing-section"><div className="wrap">
    <div className="section-heading"><h2>A Git workflow<br />for personal finances</h2><p>If you know branches and diffs, you already know the idea. Record, branch, compare, then decide.</p></div>
    <div className="workflow-grid"><div className="workflow-list">{STEPS.map((step, idx) => <button className="workflow-step" key={step.step} type="button" aria-pressed={activeStepIndex === idx} onClick={() => setActiveStepIndex(idx)}><span>{step.step}</span><div><strong>{titles[idx]}</strong><small>{step.description}</small></div></button>)}</div>
    <div className="workflow-detail" aria-live="polite"><pre><code>{activeStep.command}</code></pre><h3>{titles[activeStepIndex]}</h3><p>{activeStep.description}</p><ul>{activeStep.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div></div>
  </div></section>;
}
