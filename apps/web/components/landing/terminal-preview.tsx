"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface Snippet {
  id: string;
  title: string;
  method: string;
  endpoint: string;
  code: string;
  response: string;
}

const SNIPPETS: Snippet[] = [
  {
    id: "diff",
    title: "Compare branches",
    method: "GET",
    endpoint: "/api/diff",
    code: `curl "http://localhost:8787/api/diff?sourceBranchId=b_japan_trip&targetBranchId=b_main"`,
    response: `{
  "success": true,
  "diff": {
    "aheadBy": 2,
    "behindBy": 0,
    "netImpact": -3200,
    "uniqueToSource": [
      { "commitId": "c_flight", "message": "Flight",
        "delta": -1400, "type": "expense" },
      { "commitId": "c_hotel", "message": "Hotel",
        "delta": -1800, "type": "expense" }
    ],
    "uniqueToTarget": []
  }
}`,
  },
  {
    id: "safe-to-spend",
    title: "Safe to spend",
    method: "POST",
    endpoint: "/api/safe-to-spend",
    code: `curl -X POST http://localhost:8787/api/safe-to-spend \\
  -H "Content-Type: application/json" \\
  -d '{
    "currentBalance": 8450,
    "scheduledDeltas": [-1400, -1800, -2700],
    "reserveFloor": 1500
  }'`,
    response: `{
  "success": true,
  "result": {
    "safeToSpend": 1050,
    "projectedMinBalance": 2550,
    "riskDetected": false
  }
}`,
  },
  {
    id: "fork",
    title: "Fork a scenario",
    method: "POST",
    endpoint: "/api/branches/fork",
    code: `curl -X POST http://localhost:8787/api/branches/fork \\
  -H "Content-Type: application/json" \\
  -d '{
    "fromBranchId": "b_main",
    "newBranchName": "feat/sabbatical-q3"
  }'`,
    response: `{
  "success": true,
  "branch": {
    "id": "b_sabbatical_q3",
    "name": "feat/sabbatical-q3",
    "headCommitId": "c_9f02a1",
    "baseBranchId": "b_main",
    "createdAt": 1793014200000
  }
}`,
  },
];

export function TerminalPreview() {
  const [activeSnippetId, setActiveSnippetId] = useState("diff");
  const [copied, setCopied] = useState(false);
  const activeSnippet = SNIPPETS.find(s => s.id === activeSnippetId) || SNIPPETS[0];
  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(activeSnippet.code); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };
  return <section id="terminal" className="landing-section api-section"><div className="wrap">
    <div className="section-heading"><h2>The ledger,<br />through an API</h2><p>For developers: call the local REST API. Branch IDs and responses below are illustrative; use the IDs returned by your workspace.</p></div>
    <div className="api-tabs" aria-label="API examples">{SNIPPETS.map(snippet => <button key={snippet.id} type="button" aria-pressed={activeSnippetId === snippet.id} onClick={() => { setActiveSnippetId(snippet.id); setCopied(false); }}>{snippet.title}</button>)}</div>
    <div className="code-split"><div className="code-pane"><div className="code-heading"><span>{activeSnippet.method} {activeSnippet.endpoint}</span><button onClick={handleCopy} type="button" aria-label={copied ? "Code copied" : "Copy request code"}>{copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}<span aria-live="polite">{copied ? "Copied" : "Copy"}</span></button></div><pre><code>{activeSnippet.code}</code></pre></div><div className="code-pane"><div className="code-heading"><span>Example JSON response</span></div><pre><code>{activeSnippet.response}</code></pre></div></div>
  </div></section>;
}
