"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { GithubIcon } from "./github-icon";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return <header className="site-nav"><div className="wrap nav-inner">
    <Link href="/" className="wordmark" aria-label="Branchy home"><BrandMark />Branchy</Link>
    <nav className="nav-links" aria-label="Main navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#access">Open alpha</a><a href="#faq">FAQ</a></nav>
    <div className="nav-actions"><a href="https://github.com/alikuxac/branchy" target="_blank" rel="noopener noreferrer"><GithubIcon />GitHub</a><Link className="btn btn-small" href="/workspace">Open alpha workspace</Link></div>
    <button className="menu-toggle" type="button" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
    {mobileMenuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{[["#features", "Features"], ["#how-it-works", "How it works"], ["#access", "Open alpha"], ["#faq", "FAQ"], ["/workspace", "Open alpha workspace"], ["https://github.com/alikuxac/branchy", "GitHub"]].map(([href, label]) => <a key={href} href={href} onClick={() => setMobileMenuOpen(false)}>{label}</a>)}</nav>}
  </div></header>;
}
