import {
  BranchManager,
  calculateBranchBalance,
  calculateDiff,
  calculateSafeToSpend,
  checkRunwayAndDeficit,
  getCommitAncestry,
  type Branch,
  type CommitNode,
  type DailyBalancePoint,
  type DiffResult,
  type MergeResult,
  type RunwayWarningOptions,
  type RunwayWarningResult,
  type SafeToSpendResult,
  type TransactionPayload,
  type VirtualCommitPayload,
} from "@branchy/git-engine";

export interface ProjectTimelineDTO {
  branchId: string;
  days?: number;
  startDate?: string | number;
  initialBalance?: number;
}

export interface CheckRunwayDTO {
  branchId?: string;
  timeline?: DailyBalancePoint[];
  commits?: CommitNode[];
  days?: number;
  startDate?: string | number;
  initialBalance?: number;
  safetyBuffer?: number;
  reserveFloor?: number;
}

export interface CreateBranchDTO {
  name: string;
  baseBranchId?: string;
}

export interface ForkBranchDTO {
  fromBranchId: string;
  newBranchName: string;
  fromNodeId?: string;
}

export interface AddCommitDTO extends VirtualCommitPayload {
  branchId: string;
}

export interface CheckoutBranchDTO {
  branchId: string;
}

export interface CommitDTO {
  branchId: string;
  message: string;
  delta: number;
  payload: TransactionPayload;
}

export interface MergeBranchDTO {
  sourceBranchId: string;
  targetBranchId: string;
  message?: string;
}

export interface SimulateDiffDTO {
  sourceHeadId: string;
  targetHeadId: string;
  commits: CommitNode[];
}

export interface SafeToSpendDTO {
  currentBalance: number;
  scheduledDeltas: number[];
  reserveFloor?: number;
}

export class FinancialGitService {
  private readonly branchManager: BranchManager;

  constructor() {
    this.branchManager = new BranchManager();
    this.seedInitialBranch();
  }

  private seedInitialBranch(): void {
    this.branchManager.commit({
      branchId: "b_main",
      message: "Initial financial baseline",
      delta: 1000,
      payload: {
        amount: 1000,
        category: "Starting Balance",
        type: "income",
        description: "Initial balance for main branch",
      },
    });
  }

  public getBranches(): { activeBranchId: string; branches: Branch[] } {
    return {
      activeBranchId: this.branchManager.getActiveBranch().id,
      branches: this.branchManager.listBranches(),
    };
  }

  public getWorkspaceState(days: number = 60) {
    if (!Number.isInteger(days) || days < 0) {
      throw new Error("Projection horizon (days) must be a non-negative integer.");
    }

    const branches = this.branchManager.listBranches();
    const activeBranch = this.branchManager.getActiveBranch();
    const commitStore = this.branchManager.getCommitStore();
    const commits = Array.from(commitStore.values()).sort(
      (a, b) => b.timestamp - a.timestamp
    );
    const mainBranch = branches.find((branch) => branch.id === "b_main") ?? branches[0]!;
    const initialBalance = this.branchManager.getInitialBalance();
    const actualBalance = calculateBranchBalance(
      mainBranch.headCommitId,
      commitStore,
      initialBalance
    );
    const currentBranchBalance = calculateBranchBalance(
      activeBranch.headCommitId,
      commitStore,
      initialBalance
    );
    const mainTimeline = this.branchManager.projectTimeline(mainBranch.id, days);
    const activeTimeline = this.branchManager.projectTimeline(activeBranch.id, days);
    const activeCommitAncestry = getCommitAncestry(
      activeBranch.headCommitId,
      commitStore
    );
    const scheduledDeltas = activeCommitAncestry.map(
      (id) => commitStore.get(id)?.delta ?? 0
    );
    const safeToSpend = calculateSafeToSpend(scheduledDeltas, {
      currentBalance: currentBranchBalance,
      reserveFloor: 500,
    });
    const runway = this.branchManager.checkRunway(activeBranch.id, days, {
      reserveFloor: 0,
      safetyBuffer: 200,
    });

    return {
      branches,
      activeBranchId: activeBranch.id,
      activeBranch,
      commits,
      actualBalance,
      currentBranchBalance,
      safeToSpend,
      runway,
      mainTimeline,
      activeTimeline,
    };
  }

  public createBranch(dto: CreateBranchDTO): Branch {
    if (!dto.name || !dto.name.trim()) {
      throw new Error("Branch name is required");
    }
    return this.branchManager.createBranch({
      name: dto.name.trim(),
      baseBranchId: dto.baseBranchId,
    });
  }

  public forkBranch(dto: ForkBranchDTO): Branch {
    if (!dto.fromBranchId) {
      throw new Error("fromBranchId is required");
    }
    if (!dto.newBranchName || !dto.newBranchName.trim()) {
      throw new Error("newBranchName is required");
    }
    return this.branchManager.forkBranch(
      dto.fromBranchId,
      dto.newBranchName.trim(),
      dto.fromNodeId
    );
  }

  public checkout(dto: CheckoutBranchDTO): Branch {
    if (!dto.branchId) {
      throw new Error("branchId is required");
    }
    return this.branchManager.checkout(dto.branchId);
  }

  public deleteBranch(branchId: string): boolean {
    return this.branchManager.deleteBranch(branchId);
  }

  public addWorkspaceCommit(input: {
    amount: number;
    type: TransactionPayload["type"];
    category: string;
    description: string;
    branchId: string;
  }): CommitNode {
    const branch = this.branchManager.getBranch(input.branchId);
    if (!branch) {
      throw new Error(`Branch '${input.branchId}' not found.`);
    }
    if (!Number.isFinite(input.amount) || input.amount <= 0) {
      throw new Error("A valid positive amount is required.");
    }
    if (!["income", "expense", "transfer"].includes(input.type)) {
      throw new Error("Transaction type must be income, expense, or transfer.");
    }
    if (!input.category?.trim()) {
      throw new Error("Category is required.");
    }

    const isMain = branch.id === "b_main" || branch.name === "main";
    const delta = input.type === "expense" ? -input.amount : input.amount;
    const description = input.description?.trim() || `${input.category} (${input.type})`;

    return this.branchManager.addCommit(branch.id, {
      message: description,
      delta,
      amount: input.amount,
      type: input.type,
      category: input.category,
      description,
      nodeType: isMain ? "actual" : "projected",
      isProjected: !isMain,
      isVirtual: !isMain,
    });
  }

  public revertCommit(branchId: string, commitId: string): CommitNode {
    const commit = this.branchManager.getCommit(commitId);
    if (!commit) {
      throw new Error(`Commit '${commitId}' not found.`);
    }

    const opposingDelta = -commit.delta;
    const opposingType: TransactionPayload["type"] =
      opposingDelta > 0 ? "income" : "expense";
    const targetBranch = this.branchManager.getBranch(branchId);
    if (!targetBranch) {
      throw new Error(`Branch '${branchId}' not found.`);
    }

    const nodeType = commit.nodeType ??
      (targetBranch.id === "b_main" || targetBranch.name === "main"
        ? "actual"
        : "projected");
    const isProjected = commit.isVirtual ?? nodeType === "projected";

    return this.branchManager.addCommit(targetBranch.id, {
      message: `Revert: ${commit.message}`,
      delta: opposingDelta,
      amount: Math.abs(opposingDelta),
      type: opposingType,
      category: "Reversal",
      description: `Counter-transaction for commit ${commit.id}`,
      nodeType,
      isProjected,
      isVirtual: isProjected,
    });
  }

  public getDiff(sourceBranchId: string, targetBranchId: string): DiffResult {
    const source = this.branchManager.getBranch(sourceBranchId);
    const target = this.branchManager.getBranch(targetBranchId);

    if (!source || !target) {
      throw new Error("Source or target branch not found.");
    }

    return calculateDiff(
      source.headCommitId,
      target.headCommitId,
      this.branchManager.getCommitStore()
    );
  }

  public commit(dto: CommitDTO): CommitNode {
    return this.branchManager.commit({
      branchId: dto.branchId,
      message: dto.message,
      delta: dto.delta,
      payload: dto.payload,
    });
  }

  public addCommit(dto: AddCommitDTO): CommitNode {
    if (!dto.branchId) {
      throw new Error("branchId is required");
    }
    return this.branchManager.addCommit(dto.branchId, dto);
  }

  public merge(dto: MergeBranchDTO): MergeResult {
    return this.branchManager.merge(
      dto.sourceBranchId,
      dto.targetBranchId,
      dto.message
    );
  }

  public simulateDiff(dto: SimulateDiffDTO): DiffResult {
    const commitStore = new Map<string, CommitNode>();
    for (const commit of dto.commits || []) {
      commitStore.set(commit.id, commit);
    }
    return calculateDiff(dto.sourceHeadId, dto.targetHeadId, commitStore);
  }

  public calculateSafeToSpend(dto: SafeToSpendDTO): SafeToSpendResult {
    return calculateSafeToSpend(dto.scheduledDeltas, {
      currentBalance: dto.currentBalance,
      reserveFloor: dto.reserveFloor,
    });
  }

  public projectTimeline(dto: ProjectTimelineDTO): DailyBalancePoint[] {
    if (!dto.branchId) {
      throw new Error("branchId is required");
    }
    return this.branchManager.projectTimeline(dto.branchId, dto.days, {
      startDate: dto.startDate,
      initialBalance: dto.initialBalance,
    });
  }

  public checkRunway(dto: CheckRunwayDTO): RunwayWarningResult {
    let timeline: DailyBalancePoint[];

    if (dto.timeline) {
      timeline = dto.timeline;
    } else if (dto.branchId) {
      timeline = this.branchManager.projectTimeline(dto.branchId, dto.days, {
        startDate: dto.startDate,
        initialBalance: dto.initialBalance,
        commits: dto.commits,
      });
    } else if (dto.commits) {
      timeline = this.branchManager.projectTimeline("main", dto.days, {
        startDate: dto.startDate,
        initialBalance: dto.initialBalance,
        commits: dto.commits,
      });
    } else {
      throw new Error("Either branchId, commits, or timeline is required to check runway.");
    }

    return checkRunwayAndDeficit(timeline, {
      safetyBuffer: dto.safetyBuffer ?? dto.reserveFloor,
      reserveFloor: dto.reserveFloor ?? dto.safetyBuffer,
    });
  }
}

export const financialGitService = new FinancialGitService();
