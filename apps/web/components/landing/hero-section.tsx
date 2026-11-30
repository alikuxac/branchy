"use client";
import { useState } from "react";
import Link from "next/link";
import { GitBranch, GitFork } from "lucide-react";

interface Scenario {
  id: string;
  name: string;
  badge: string;
  description: string;
  balance: number;
  delta: number;
  safeToSpend: number;
  runwayDays: number;
  riskDetected: boolean;
  commits: Array<{
    hash: string;
    label: string;
    amount: string;
    type: "income" | "expense" | "virtual";
  }>;
}

const SCENARIOS: Scenario[] = [
  {
    id: "main",
    name: "main",
    badge: "Actual Ledger",
    description: "Example ledger with manually entered income and expenses. No bank connection is used.",
    balance: 8450,
    delta: 0,
    safeToSpend: 4250,
    runwayDays: 60,
    riskDetected: false,
    commits: [
      { hash: "c1a90f", label: "Salary Deposit", amount: "+$4,800", type: "income" },
      { hash: "f82b14", label: "Apartment Rent", amount: "-$1,650", type: "expense" },
      { hash: "e34d71", label: "Cloudflare & SaaS", amount: "-$140", type: "expense" },
    ],
  },
  {
    id: "trip",
    name: "feat/tokyo-trip",
    badge: "Simulated Scenario",
    description: "A two-week Tokyo trip, planned in a separate branch. Your main ledger stays unchanged.",
    balance: 5250,
    delta: -3200,
    safeToSpend: 1050,
    runwayDays: 45,
    riskDetected: false,
    commits: [
      { hash: "c1a90f", label: "Salary Deposit", amount: "+$4,800", type: "income" },
      { hash: "8a1e93", label: "[Virtual] Flight ANA", amount: "-$1,400", type: "virtual" },
      { hash: "4d7c22", label: "[Virtual] Shinjuku Hotel", amount: "-$1,800", type: "virtual" },
    ],
  },
  {
    id: "car",
    name: "feat/car-lease",
    badge: "Runway Breach Alert",
    description: "A car lease with $3,000 upfront and $850 monthly payments, including the first months of costs.",
    balance: 2950,
    delta: -5500,
    safeToSpend: 0,
    runwayDays: 24,
    riskDetected: true,
    commits: [
      { hash: "c1a90f", label: "Salary Deposit", amount: "+$4,800", type: "income" },
      { hash: "9f012b", label: "[Virtual] Down Payment", amount: "-$3,000", type: "virtual" },
      { hash: "2c8411", label: "[Virtual] Monthly Payment", amount: "-$850", type: "virtual" },
    ],
  },
  {
    id: "saas",
    name: "feat/saas-sideproject",
    badge: "Revenue Expansion",
    description: "A side project with $4,200 in expected income and $400 in hosting costs. Income is a projection.",
    balance: 12250,
    delta: +3800,
    safeToSpend: 7800,
    runwayDays: 90,
    riskDetected: false,
    commits: [
      { hash: "c1a90f", label: "Salary Deposit", amount: "+$4,800", type: "income" },
      { hash: "6b33fa", label: "[Virtual] 10x Team Tier", amount: "+$4,200", type: "virtual" },
      { hash: "11a0de", label: "[Virtual] AWS & Workers", amount: "-$400", type: "virtual" },
    ],
  },
];

export function HeroSection() {
  const [activeScenario, setActiveScenario] = useState<Scenario>(SCENARIOS[0]);
  const labels = ["Main ledger", "Tokyo trip", "Car lease", "Side project"];
  return (
    <section className="hero" data-enter>
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <div className="hero-status"><span className="status-dot" aria-hidden="true" />v0.1.0-alpha · Open source</div>
          <h1>Personal finance<br />for every <span className="keep-word">what-if</span></h1>
          <p>Try a trip, a car payment, or a side project in a separate branch. Compare the cash-flow impact before changing your main ledger.</p>
          <div className="hero-actions">
            <Link href="/workspace" className="btn">Open alpha workspace</Link>
            <a href="#interactive-demo" className="btn btn-quiet">Try a scenario <GitFork aria-hidden="true" /></a>
          </div>
          <p className="hero-alpha-note">Early alpha. Ledger data is held in memory and resets when the API restarts. Use sample data.</p>
        </div>
        <div id="interactive-demo" className="app-frame" aria-label="Interactive spending scenario comparison">
          <div className="demo-topbar"><strong><GitBranch aria-hidden="true" /> Your financial branches</strong><span>Illustrative example</span></div>
          <div className="scenario-tabs" aria-label="Spending scenarios">
            {SCENARIOS.map((scenario, i) => <button key={scenario.id} type="button" aria-pressed={activeScenario.id === scenario.id} onClick={() => setActiveScenario(scenario)}>{labels[i]}</button>)}
          </div>
          <div className="demo-content" aria-live="polite">
            <div className="demo-summary">
              <div><p>Projected balance</p><div className="demo-balance">${activeScenario.balance.toLocaleString("en-US")}</div></div>
              <span className="branch-tag"><GitBranch aria-hidden="true" />{activeScenario.name}</span>
            </div>
            <div className="demo-delta"><span className={activeScenario.delta < 0 ? "negative" : activeScenario.delta > 0 ? "positive" : ""}>{activeScenario.delta < 0 ? "−" : activeScenario.delta > 0 ? "+" : ""}${Math.abs(activeScenario.delta).toLocaleString("en-US")}</span> compared with main</div>
            <ol className="commit-list">{activeScenario.commits.map((commit) => <li key={commit.hash} className={`commit-row ${commit.type === "virtual" ? "is-virtual" : ""}`}><span className="commit-node" aria-hidden="true" /><div>{commit.label.replace("[Virtual] ", "")}<small>{commit.hash} / {commit.type === "virtual" ? "projected" : "committed"}</small></div><span className={`commit-amount ${commit.amount.startsWith("+") ? "positive" : ""}`}>{commit.amount}</span></li>)}</ol>
            <dl className="demo-stats"><div><dt>Safe to spend</dt><dd className={activeScenario.riskDetected ? "negative" : "positive"}>${activeScenario.safeToSpend.toLocaleString("en-US")}</dd></div><div><dt>Runway</dt><dd>{activeScenario.runwayDays} <span>days</span></dd></div></dl>
          </div>
          <div className="demo-note">{activeScenario.riskDetected ? "Reserve breach detected. " : ""}{activeScenario.description}</div>
        </div>
      </div>
    </section>
  );
}
