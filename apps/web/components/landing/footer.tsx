import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { GithubIcon } from "./github-icon";
export function Footer() {
  return <footer className="site-footer"><div className="wrap"><div className="footer-grid">
    <div><Link href="/" className="wordmark"><BrandMark />Branchy</Link><p>Personal finance for every what-if. Branch a spending plan and compare its impact.</p></div>
    <div><h3>Product</h3><ul><li><a href="#features">Spending scenarios</a></li><li><a href="#interactive-demo">Try a scenario</a></li><li><a href="#how-it-works">How it works</a></li><li><Link href="/workspace">Open alpha workspace</Link></li></ul></div>
    <div><h3>For developers</h3><ul><li><a href="#terminal">REST API examples</a></li><li><a href="https://github.com/alikuxac/branchy#local-development">Local setup</a></li><li><a href="https://github.com/alikuxac/branchy" target="_blank" rel="noopener noreferrer"><GithubIcon />Source code</a></li><li><a href="https://github.com/alikuxac/branchy/issues">Report an issue</a></li></ul></div>
    <div><h3>Alpha release</h3><p>v0.1.0-alpha. Ledger data resets when the API restarts. Use sample data.</p><a href="#access">Read alpha limitations</a><a href="https://github.com/alikuxac/branchy/blob/main/LICENSE">AGPL-3.0 license</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Branchy</span><span>Open-source personal finance · AGPL-3.0</span></div></div></footer>;
}
