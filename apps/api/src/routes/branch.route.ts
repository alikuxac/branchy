import { Hono } from "hono";
import {
  financialGitService,
  type AddCommitDTO,
  type CheckoutBranchDTO,
  type CommitDTO,
  type CreateBranchDTO,
  type ForkBranchDTO,
  type MergeBranchDTO,
} from "../services/financial-git.service.js";

export const branchRouter = new Hono();

branchRouter.get("/", (c) => {
  try {
    const days = Number(c.req.query("days") ?? "60");
    if (!Number.isInteger(days) || days < 0) {
      return c.json({ success: false, error: "days must be a non-negative integer" }, 400);
    }
    return c.json({ success: true, ...financialGitService.getWorkspaceState(days) });
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});

branchRouter.post("/", async (c) => {
  try {
    const body = await c.req.json<
      CreateBranchDTO & Partial<ForkBranchDTO> & { fromBranchId?: string; fromNodeId?: string }
    >();
    const branchName = body.name ?? body.newBranchName;
    if (!branchName?.trim()) {
      return c.json({ success: false, error: "Branch name is required" }, 400);
    }

    const branch = body.fromBranchId
      ? financialGitService.forkBranch({
          fromBranchId: body.fromBranchId,
          newBranchName: branchName,
          fromNodeId: body.fromNodeId,
        })
      : financialGitService.createBranch({ ...body, name: branchName });
    financialGitService.checkout({ branchId: branch.id });
    return c.json(
      { success: true, branch, ...financialGitService.getWorkspaceState() },
      201
    );
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});

branchRouter.delete("/", (c) => {
  try {
    const branchId = c.req.query("branchId");
    if (!branchId) {
      return c.json({ success: false, error: "branchId query parameter is required" }, 400);
    }
    financialGitService.deleteBranch(branchId);
    return c.json({ success: true, ...financialGitService.getWorkspaceState() });
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});

branchRouter.post("/fork", async (c) => {
  try {
    const body = await c.req.json<ForkBranchDTO>();
    const branch = financialGitService.forkBranch(body);
    return c.json({ success: true, branch }, 201);
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ error: error.message }, 400);
  }
});

branchRouter.post("/checkout", async (c) => {
  try {
    const body = await c.req.json<CheckoutBranchDTO>();
    financialGitService.checkout(body);
    return c.json({
      success: true,
      ...financialGitService.getWorkspaceState(),
    });
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});

branchRouter.post("/merge", async (c) => {
  try {
    const body = await c.req.json<MergeBranchDTO>();
    if (!body.sourceBranchId || !body.targetBranchId) {
      return c.json(
        { success: false, error: "sourceBranchId and targetBranchId are required" },
        400
      );
    }
    const result = financialGitService.merge(body);
    financialGitService.checkout({ branchId: body.targetBranchId });
    return c.json({ success: true, result, ...financialGitService.getWorkspaceState() });
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ success: false, error: error.message }, 400);
  }
});

branchRouter.post("/commit", async (c) => {
  try {
    const body = await c.req.json<CommitDTO>();
    const commit = financialGitService.commit(body);
    return c.json({ success: true, commit }, 201);
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ error: error.message }, 400);
  }
});

branchRouter.post("/virtual-commit", async (c) => {
  try {
    const body = await c.req.json<AddCommitDTO>();
    const commit = financialGitService.addCommit(body);
    return c.json({ success: true, commit }, 201);
  } catch (err: unknown) {
    const error = err as Error;
    return c.json({ error: error.message }, 400);
  }
});

