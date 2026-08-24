export type MemberId = "dad" | "mom" | "alex" | "tim" | "unassigned";
export type Product = "home" | "task" | "rewards";
export type Device = "wall" | "mobile";
export type TaskStatus = "unclaimed" | "claimed" | "pending" | "done";
export type Period = "morning" | "afternoon" | "evening" | "chores";
export type TaskFilter = "all" | "mine" | "unclaimed" | "pending" | "done";
export type IdleKind = "morning" | "morning-note" | "night";

export interface Member {
  id: Exclude<MemberId, "unassigned">;
  name: string;
  role: "parent" | "kid";
  stars: number;
  color: string;
  soft: string;
}

export interface ChoreTask {
  id: string;
  title: string;
  createdBy: Exclude<MemberId, "unassigned">;
  assignee: MemberId;
  payout: number;
  status: TaskStatus;
  time?: string;
  period?: Period;
  kind: "time" | "chore";
}

export interface RewardItem {
  id: string;
  title: string;
  cost: number;
}

export interface HistoryItem {
  id: string;
  label: string;
  when: string;
  stars: number;
}
