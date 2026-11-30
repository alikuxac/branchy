import { GitBranch, GitCompare, ShieldAlert, Server } from "lucide-react";
export function FeatureBento() {
  return <section id="features" className="landing-section"><div className="wrap">
    <div className="section-heading"><h2>One ledger.<br />Different possibilities.</h2><p>Keep your transaction history intact while testing the decisions ahead.</p></div>
    <div className="feature-grid">
      <article className="feature-item"><GitBranch aria-hidden="true" /><div><h3>Branch from any transaction</h3><p>Fork a timeline at any commit or checkpoint. Test a house purchase, a job change, or a sabbatical in a separate branch.</p><div className="mini-rail">main</div><div className="mini-rail scenario">feat/house-mortgage</div><div className="feature-detail"><span>Forked at c_rent_pay</span><span>Down payment −$45,000</span></div></div></article>
      <article className="feature-item"><GitCompare aria-hidden="true" /><div><h3>Compare the cash-flow difference</h3><p>See which transactions differ and how much a plan changes your projected balance.</p><div className="feature-comparison"><div><span>Main ledger</span><strong>$8,450</strong></div><div><span>Scenario</span><strong>$5,050</strong></div><div><span>Scenario impact</span><strong className="negative">−$3,400</strong></div></div></div></article>
      <article className="feature-item"><ShieldAlert aria-hidden="true" /><div><h3>Check your reserve</h3><p>Choose a forecast horizon and see when projected spending would reach your reserve threshold.</p><div className="reserve-warning"><span>Example: day 37</span><strong>−$1,450</strong><span>Below an example $2,000 reserve</span></div></div></article>
      <article className="feature-item"><Server aria-hidden="true" /><div><h3>Inspect the calculation</h3><p>Trace the projection through an open-source TypeScript engine. Run the web app and API locally to try it yourself.</p><div className="feature-detail"><span>Source on GitHub</span><span>Git-inspired history</span><span>REST API</span><span>In-memory alpha</span></div></div></article>
    </div>
  </div></section>;
}
