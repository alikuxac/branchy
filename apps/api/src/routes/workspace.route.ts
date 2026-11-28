import { Hono } from "hono";
import { financialGitService } from "../services/financial-git.service.js";

export const workspaceRouter = new Hono();

workspaceRouter.post("/commits", async (c) => {
  try {
    const body = await c.req.json<{
      amount: number;
      type: "income" | "expense" | "transfer";
      category: string;
      description?: string;
      branchId: string;
    }>();
    if (!body.branchId) {
      return c.json({ success: false, error: "branchId is required" }, 400);
    }
    const commit = financialGitService.addWorkspaceCommit({
      ...body,
      description: body.description ?? "",
    });
    return c.json(
      { success: true, commit, ...financialGitService.getWorkspaceState() },
      201
    );
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});

workspaceRouter.post("/commits/revert", async (c) => {
  try {
    const body = await c.req.json<{ branchId?: string; commitId: string }>();
    if (!body.commitId) {
      return c.json({ success: false, error: "commitId is required" }, 400);
    }
    const branchId = body.branchId ?? financialGitService.getBranches().activeBranchId;
    const commit = financialGitService.revertCommit(branchId, body.commitId);
    return c.json(
      { success: true, commit, ...financialGitService.getWorkspaceState() },
      201
    );
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});

workspaceRouter.get("/diff", (c) => {
  try {
    const sourceBranchId = c.req.query("sourceBranchId");
    const targetBranchId = c.req.query("targetBranchId") ?? "b_main";
    if (!sourceBranchId) {
      return c.json({ success: false, error: "sourceBranchId is required" }, 400);
    }
    return c.json({
      success: true,
      diff: financialGitService.getDiff(sourceBranchId, targetBranchId),
    });
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});
