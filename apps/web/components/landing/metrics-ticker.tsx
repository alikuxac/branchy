import { Cpu, Zap, Shield, GitBranch } from "lucide-react";
import type React from "react";

interface Metric {
  value: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const METRICS: Metric[] = [
  {
    value: "Branch",
    label: "Keep plans separate",
    sublabel: "Try a spending decision without changing your main ledger",
    icon: Zap,
  },
  {
    value: "Compare",
    label: "See the difference",
    sublabel: "Compare transactions and balances across two scenarios",
    icon: Shield,
  },
  {
    value: "Calculate",
    label: "Follow the numbers",
    sublabel: "Projections use your inputs and TypeScript calculations",
    icon: Cpu,
  },
  {
    value: "AGPL-3.0",
    label: "Read the source",
    sublabel: "Inspect the engine and run the alpha on your own infrastructure",
    icon: GitBranch,
  },
];

export function MetricsTicker() {
  return <section className="fact-strip" aria-label="How Branchy works"><div className="wrap facts">{METRICS.map(item => <div key={item.label}><strong>{item.value}</strong><h2>{item.label}</h2><p className="fact-description">{item.sublabel}</p></div>)}</div></section>;
}
