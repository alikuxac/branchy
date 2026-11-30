"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "Who is Branchy for?",
    answer:
      "Branchy is for people who want to compare personal spending decisions using a Git-inspired workflow. Keep income and expenses in main, then branch a trip, a car payment, or a change in income to compare the impact. The current alpha is for experimentation with sample data.",
  },
  {
    question: "Does Branchy connect to my bank?",
    answer:
      "No. Transactions are entered manually. Branchy does not verify your bank balance, move money, or submit payments. The landing-page scenarios are illustrative examples.",
  },
  {
    question: "Will my data be saved?",
    answer:
      "The current API stores ledger data in memory. Restarting the API resets that data. A D1 database schema exists in the repository, but the ledger service does not yet use it for persistent storage. Use sample data in this alpha, including self-hosted instances.",
  },
  {
    question: "Can I self-host Branchy on my own infrastructure?",
    answer:
      "Yes. The source is available under AGPL-3.0. The repository README explains how to run the Next.js web app and Cloudflare Workers API locally. The same in-memory storage limitation applies when you self-host.",
  },
  {
    question: "What does Safe to spend mean?",
    answer:
      "Main ledger balance is the total of the entries you have recorded in main. Safe to spend estimates the amount above a reserve floor using the active branch and the inputs supplied to the calculation. Forecasts depend on those inputs and are not bank-verified balances or a guarantee of future funds.",
  },
  {
    question: "What happens when I merge a scenario into main?",
    answer:
      "Merging includes the scenario's transactions in main and changes the ledger baseline. Review the comparison first. You can also delete a scenario you no longer need. These actions only affect the Branchy ledger; they do not change a bank account.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggle = (idx: number) => setOpenIndex(openIndex === idx ? null : idx);
  return <section id="faq" className="landing-section"><div className="wrap faq-layout"><div><h2>Questions<br />about Branchy</h2><p>Branching, privacy, and the details behind your forecast.</p></div><div>{FAQS.map((faq, idx) => <div className="faq-item" key={faq.question}><button type="button" className="faq-question" onClick={() => toggle(idx)} aria-expanded={openIndex === idx} aria-controls={`faq-answer-${idx}`}><span>{faq.question}</span>{openIndex === idx ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}</button>{openIndex === idx && <div id={`faq-answer-${idx}`} className="faq-answer">{faq.answer}</div>}</div>)}</div></div></section>;
}
