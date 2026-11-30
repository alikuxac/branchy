import { Workspace } from "@/components/layout/workspace";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alpha workspace — Branchy",
  description: "Try spending scenarios, compare cash-flow forecasts, and review your main ledger in the Branchy alpha. Use sample data; ledger storage is in memory.",
};

export default function WorkspacePage() {
  return <Workspace />;
}
