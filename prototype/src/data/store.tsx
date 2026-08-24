import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type {
  ChoreTask,
  HistoryItem,
  Member,
  MemberId,
  RewardItem,
  TaskFilter,
} from "./types";

export const MEMBERS: Member[] = [
  { id: "dad", name: "Dad", role: "parent", stars: 26, color: "var(--member-dad)", soft: "var(--member-dad-soft)" },
  { id: "mom", name: "Mom", role: "parent", stars: 18, color: "var(--member-mom)", soft: "var(--member-mom-soft)" },
  { id: "alex", name: "Alex", role: "kid", stars: 42, color: "var(--member-alex)", soft: "var(--member-alex-soft)" },
  { id: "tim", name: "Tim", role: "kid", stars: 72, color: "var(--member-tim)", soft: "var(--member-tim-soft)" },
];

export const CATALOG: RewardItem[] = [
  { id: "movie", title: "Pick the movie", cost: 30 },
  { id: "story", title: "Extra story", cost: 15 },
  { id: "ice", title: "Ice cream night", cost: 50 },
  { id: "skip", title: "Skip a chore", cost: 80 },
  { id: "lego", title: "New Lego set", cost: 200 },
  { id: "donut", title: "Donut cream night", cost: 100 },
];

const INITIAL_TASKS: ChoreTask[] = [
  { id: "walk", title: "Walk Bugs in the Park", createdBy: "mom", assignee: "unassigned", payout: 20, status: "unclaimed", kind: "chore" },
  { id: "trash", title: "Take out the Trash", createdBy: "mom", assignee: "unassigned", payout: 10, status: "unclaimed", kind: "chore" },
  { id: "parcel", title: "Receive Mom's Parcel", createdBy: "mom", assignee: "unassigned", payout: 10, status: "unclaimed", kind: "chore" },
  { id: "brush", title: "Brush teeth", createdBy: "dad", assignee: "dad", payout: 0, status: "done", time: "7:30 AM", period: "morning", kind: "time" },
  { id: "dress", title: "Get dressed", createdBy: "dad", assignee: "dad", payout: 0, status: "claimed", time: "7:40 AM", period: "morning", kind: "time" },
  { id: "lunch", title: "Pack lunch", createdBy: "dad", assignee: "dad", payout: 0, status: "claimed", time: "7:50 AM", period: "morning", kind: "time" },
  { id: "pickup", title: "Pickup party food", createdBy: "mom", assignee: "mom", payout: 0, status: "claimed", time: "2:00 PM", period: "afternoon", kind: "time" },
  { id: "yoga", title: "Yoga stretch", createdBy: "mom", assignee: "mom", payout: 0, status: "claimed", time: "4:00 PM", period: "afternoon", kind: "time" },
  { id: "hw", title: "Homework", createdBy: "mom", assignee: "alex", payout: 0, status: "done", time: "6:30 PM", period: "evening", kind: "time" },
  { id: "piano", title: "Practice piano", createdBy: "mom", assignee: "alex", payout: 10, status: "claimed", time: "7:00 PM", period: "evening", kind: "time" },
  { id: "lights", title: "Lights out", createdBy: "mom", assignee: "alex", payout: 0, status: "claimed", time: "8:30 PM", period: "evening", kind: "time" },
  { id: "fish", title: "Feed the fish", createdBy: "mom", assignee: "tim", payout: 10, status: "claimed", kind: "chore", period: "chores" },
  { id: "walk-tim", title: "Walk Bugs in the Park", createdBy: "mom", assignee: "tim", payout: 20, status: "pending", kind: "chore", period: "chores" },
  { id: "recycle", title: "Take out recycling", createdBy: "mom", assignee: "tim", payout: 10, status: "claimed", kind: "chore", period: "chores" },
  { id: "groceries", title: "Buy Groceries", createdBy: "mom", assignee: "mom", payout: 10, status: "claimed", kind: "chore" },
  { id: "bags", title: "Pack party bags", createdBy: "mom", assignee: "mom", payout: 10, status: "claimed", kind: "chore" },
  { id: "parcels-in", title: "Take parcels inside", createdBy: "mom", assignee: "unassigned", payout: 10, status: "unclaimed", kind: "chore" },
  { id: "dad-trash", title: "Take out trash", createdBy: "mom", assignee: "dad", payout: 10, status: "claimed", kind: "chore" },
];

const INITIAL_HISTORY: HistoryItem[] = [
  { id: "h1", label: "You approved Tim", when: "Today, 4:12 PM", stars: 20 },
  { id: "h2", label: "Buy Groceries done", when: "Today, 9:40 AM", stars: 10 },
  { id: "h3", label: "Gift to Alex", when: "Yesterday", stars: -10 },
  { id: "h4", label: "Ice cream night", when: "Mon", stars: -50 },
];

export interface SuccessPayload {
  kind: "morning" | "afternoon" | "evening" | "chore" | "redeem";
  memberId: Exclude<MemberId, "unassigned">;
  title: string;
  stars: number;
  scope?: "task" | "period";
}

interface State {
  members: Member[];
  tasks: ChoreTask[];
  catalog: RewardItem[];
  history: HistoryItem[];
  redeemed: Record<string, string[]>;
  filter: TaskFilter;
  success: SuccessPayload | null;
  toast: string | null;
  viewer: Exclude<MemberId, "unassigned">;
  giftAmount: number;
  giftTo: Exclude<MemberId, "unassigned">;
}

type Action =
  | { type: "SET_FILTER"; filter: TaskFilter }
  | { type: "CLAIM"; taskId: string; memberId: Exclude<MemberId, "unassigned"> }
  | { type: "COMPLETE"; taskId: string }
  | { type: "APPROVE"; taskId: string }
  | { type: "REJECT"; taskId: string }
  | { type: "CREATE"; title: string; assignee: MemberId; payout: number; time?: string }
  | { type: "REDEEM"; memberId: Exclude<MemberId, "unassigned">; rewardId: string }
  | { type: "GIFT"; to: Exclude<MemberId, "unassigned">; amount: number }
  | { type: "SET_SUCCESS"; success: SuccessPayload | null }
  | { type: "TOAST"; message: string | null }
  | { type: "SET_GIFT"; to?: Exclude<MemberId, "unassigned">; amount?: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_FILTER":
      return { ...state, filter: action.filter };
    case "CLAIM":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.taskId
            ? { ...t, assignee: action.memberId, status: "claimed" }
            : t,
        ),
        toast: `Claimed for ${action.memberId}`,
      };
    case "COMPLETE": {
      const task = state.tasks.find((t) => t.id === action.taskId);
      if (!task || task.assignee === "unassigned") return state;
      const member = state.members.find((m) => m.id === task.assignee);
      const needsApproval = Boolean(member && member.role === "kid" && task.payout > 0);
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.taskId
            ? { ...t, status: needsApproval ? "pending" : "done" }
            : t,
        ),
        members:
          needsApproval || task.payout === 0
            ? state.members
            : state.members.map((m) =>
                m.id === task.assignee ? { ...m, stars: m.stars + task.payout } : m,
              ),
        toast: needsApproval ? "Waiting on a parent" : "Done",
      };
    }
    case "APPROVE": {
      const task = state.tasks.find((t) => t.id === action.taskId);
      if (!task || task.assignee === "unassigned") return state;
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.taskId ? { ...t, status: "done" } : t)),
        members: state.members.map((m) =>
          m.id === task.assignee ? { ...m, stars: m.stars + task.payout } : m,
        ),
        history: [
          {
            id: `h-${Date.now()}`,
            label: `You approved ${MEMBERS.find((m) => m.id === task.assignee)?.name ?? ""}`,
            when: "Just now",
            stars: task.payout,
          },
          ...state.history,
        ],
        toast: "Approved",
      };
    }
    case "REJECT":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.taskId ? { ...t, status: "claimed" } : t,
        ),
        toast: "Sent back",
      };
    case "CREATE":
      return {
        ...state,
        tasks: [
          {
            id: `new-${Date.now()}`,
            title: action.title,
            createdBy: "mom",
            assignee: action.assignee,
            payout: action.payout,
            status: action.assignee === "unassigned" ? "unclaimed" : "claimed",
            time: action.time,
            kind: action.time ? "time" : "chore",
          },
          ...state.tasks,
        ],
        toast: "Task created",
      };
    case "REDEEM": {
      const reward = state.catalog.find((r) => r.id === action.rewardId);
      const member = state.members.find((m) => m.id === action.memberId);
      if (!reward || !member || member.stars < reward.cost) return state;
      return {
        ...state,
        members: state.members.map((m) =>
          m.id === action.memberId ? { ...m, stars: m.stars - reward.cost } : m,
        ),
        redeemed: {
          ...state.redeemed,
          [action.memberId]: [...(state.redeemed[action.memberId] ?? []), action.rewardId],
        },
        history: [
          {
            id: `h-${Date.now()}`,
            label: reward.title,
            when: "Just now",
            stars: -reward.cost,
          },
          ...state.history,
        ],
        toast: null,
        success: {
          kind: "redeem",
          memberId: action.memberId,
          title: reward.title,
          stars: reward.cost,
        },
      };
    }
    case "GIFT":
      return {
        ...state,
        members: state.members.map((m) => {
          if (m.id === "mom") return { ...m, stars: m.stars - action.amount };
          if (m.id === action.to) return { ...m, stars: m.stars + action.amount };
          return m;
        }),
        history: [
          {
            id: `h-${Date.now()}`,
            label: `Gift to ${MEMBERS.find((m) => m.id === action.to)?.name ?? ""}`,
            when: "Just now",
            stars: -action.amount,
          },
          ...state.history,
        ],
        toast: "Gift sent",
      };
    case "SET_SUCCESS":
      return { ...state, success: action.success };
    case "TOAST":
      return { ...state, toast: action.message };
    case "SET_GIFT":
      return {
        ...state,
        giftTo: action.to ?? state.giftTo,
        giftAmount: action.amount ?? state.giftAmount,
      };
    default:
      return state;
  }
}

const HouseholdContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
  member: (id: MemberId) => Member | undefined;
} | null>(null);

export function HouseholdProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    members: MEMBERS.map((m) => ({ ...m })),
    tasks: INITIAL_TASKS,
    catalog: CATALOG,
    history: INITIAL_HISTORY,
    redeemed: {},
    filter: "all",
    success: null,
    toast: null,
    viewer: "mom",
    giftAmount: 10,
    giftTo: "tim",
  });
  const value = useMemo(
    () => ({
      state,
      dispatch,
      member: (id: MemberId) => state.members.find((m) => m.id === id),
    }),
    [state],
  );
  return <HouseholdContext.Provider value={value}>{children}</HouseholdContext.Provider>;
}

export function useHousehold() {
  const ctx = useContext(HouseholdContext);
  if (!ctx) throw new Error("HouseholdProvider missing");
  return ctx;
}

export function periodComplete(
  tasks: ChoreTask[],
  memberId: Exclude<MemberId, "unassigned">,
  period: NonNullable<ChoreTask["period"]>,
) {
  const slice = tasks.filter((t) => t.assignee === memberId && t.period === period);
  return slice.length > 0 && slice.every((t) => t.status === "done");
}

export function taskSuccessPayload(
  task: ChoreTask,
  memberId: Exclude<MemberId, "unassigned">,
  nextTasks: ChoreTask[],
): SuccessPayload {
  const isChore = task.kind === "chore" || task.period === "chores";
  const period = task.period;
  const periodDone =
    !isChore && period && period !== "chores"
      ? periodComplete(nextTasks, memberId, period)
      : false;
  const kind: SuccessPayload["kind"] = isChore
    ? "chore"
    : period && period !== "chores"
      ? period
      : "chore";
  const stars = task.payout > 0 ? task.payout : periodDone ? 10 : isChore ? 10 : 0;
  return {
    kind,
    memberId,
    title: task.title,
    stars,
    scope: periodDone ? "period" : "task",
  };
}
