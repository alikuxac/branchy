import assert from "node:assert/strict";
import test from "node:test";
import app from "../src/index.js";

test("workspace API supports the web client branch and ledger flows", async () => {
  const stateResponse = await app.request("/api/branches?days=3");
  const initialState = await stateResponse.json<{
    success: boolean;
    branches: Array<{ id: string; name: string }>;
    activeBranchId: string;
    commits: unknown[];
    mainTimeline: unknown[];
    activeTimeline: unknown[];
    runway: { riskDetected: boolean };
  }>();

  assert.equal(stateResponse.status, 200);
  assert.equal(initialState.success, true);
  assert.equal(initialState.activeBranchId, "b_main");
  assert.ok(initialState.branches.some((branch) => branch.id === "b_main"));
  assert.equal(initialState.commits.length, 1);
  assert.equal(initialState.mainTimeline.length, 3);
  assert.equal(initialState.activeTimeline.length, 3);
  assert.equal(typeof initialState.runway.riskDetected, "boolean");

  const branchResponse = await app.request("/api/branches", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "api-smoke-scenario", fromBranchId: "b_main" }),
  });
  const branchResult = await branchResponse.json<{
    success: boolean;
    branch: { id: string };
    activeBranchId: string;
  }>();

  assert.equal(branchResponse.status, 201);
  assert.equal(branchResult.success, true);
  assert.equal(branchResult.activeBranchId, branchResult.branch.id);

  const commitResponse = await app.request("/api/commits", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: 120,
      type: "expense",
      category: "Equipment",
      description: "API integration test purchase",
      branchId: branchResult.branch.id,
    }),
  });
  const commitResult = await commitResponse.json<{
    success: boolean;
    commit: { id: string; delta: number; nodeType?: string };
  }>();

  assert.equal(commitResponse.status, 201);
  assert.equal(commitResult.success, true);
  assert.equal(commitResult.commit.delta, -120);
  assert.equal(commitResult.commit.nodeType, "projected");

  const diffResponse = await app.request(
    `/api/diff?sourceBranchId=${branchResult.branch.id}&targetBranchId=b_main`
  );
  const diffResult = await diffResponse.json<{
    success: boolean;
    diff: { netImpact: number };
  }>();

  assert.equal(diffResponse.status, 200);
  assert.equal(diffResult.success, true);
  assert.equal(diffResult.diff.netImpact, -120);

  const revertResponse = await app.request("/api/commits/revert", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      branchId: branchResult.branch.id,
      commitId: commitResult.commit.id,
    }),
  });

  assert.equal(revertResponse.status, 201);

  const mergeResponse = await app.request("/api/branches/merge", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sourceBranchId: branchResult.branch.id,
      targetBranchId: "b_main",
      message: "API integration test merge",
    }),
  });
  const mergeResult = await mergeResponse.json<{
    success: boolean;
    activeBranchId: string;
  }>();

  assert.equal(mergeResponse.status, 200);
  assert.equal(mergeResult.success, true);
  assert.equal(mergeResult.activeBranchId, "b_main");
});

test("API CORS allows the configured web origin and rejects other origins", async () => {
  const allowedResponse = await app.request(
    "/api/branches",
    { headers: { Origin: "https://app.branchy.example" } },
    { WEB_ORIGIN: "https://app.branchy.example" }
  );

  assert.equal(
    allowedResponse.headers.get("Access-Control-Allow-Origin"),
    "https://app.branchy.example"
  );

  const rejectedResponse = await app.request(
    "/api/branches",
    { headers: { Origin: "https://untrusted.example" } },
    { WEB_ORIGIN: "https://app.branchy.example" }
  );

  assert.equal(rejectedResponse.headers.get("Access-Control-Allow-Origin"), null);

  const preflightResponse = await app.request(
    "/api/commits",
    {
      method: "OPTIONS",
      headers: {
        Origin: "http://localhost:3000",
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
      },
    }
  );

  assert.equal(preflightResponse.status, 204);
  assert.equal(
    preflightResponse.headers.get("Access-Control-Allow-Origin"),
    "http://localhost:3000"
  );
  assert.match(preflightResponse.headers.get("Access-Control-Allow-Methods") ?? "", /POST/);
});
