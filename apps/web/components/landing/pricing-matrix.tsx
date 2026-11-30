import Link from "next/link";
import { Check } from "lucide-react";

const OPTIONS = [
  {
    id: "workspace",
    name: "Try the alpha",
    status: "Browser workspace",
    description: "Use sample numbers to see how a spending decision changes your cash-flow forecast.",
    features: [
      "Manual income and expense entries",
      "Separate spending scenarios",
      "Balance comparisons and cash-flow forecasts",
    ],
    ctaLabel: "Open alpha workspace",
    ctaHref: "/workspace",
    primary: true,
  },
  {
    id: "source",
    name: "Run it yourself",
    status: "AGPL-3.0",
    description: "Clone the project, inspect the engine, and run the web app and API on your own machine.",
    features: [
      "TypeScript calculation and branching engine",
      "Next.js web app and Cloudflare Workers API",
      "Local setup instructions in the repository",
    ],
    ctaLabel: "View source on GitHub",
    ctaHref: "https://github.com/alikuxac/branchy",
    primary: false,
  },
];

export function AlphaAccess() {
  return (
    <section id="access" className="landing-section">
      <div className="wrap">
        <div className="section-heading">
          <h2>Start with<br />the alpha</h2>
          <p>Branchy is an open-source project in early development. Try the workspace or inspect the code.</p>
        </div>
        <div className="access-grid">
          {OPTIONS.map((option) => (
            <article className="access-option" key={option.id}>
              <span className="access-status">{option.status}</span>
              <h3>{option.name}</h3>
              <p>{option.description}</p>
              <ul>
                {option.features.map((feature) => (
                  <li key={feature}><Check aria-hidden="true" /><span>{feature}</span></li>
                ))}
              </ul>
              <Link className={`btn ${option.primary ? "" : "btn-quiet"}`} href={option.ctaHref}>{option.ctaLabel}</Link>
            </article>
          ))}
        </div>
        <div className="alpha-limitations">
          <strong>Before you try it</strong>
          <p>Ledger data is held in memory and resets when the API restarts, including when you self-host. Bank sync, persistent backups, and shared accounts are not available in this alpha. Use sample data.</p>
        </div>
      </div>
    </section>
  );
}
