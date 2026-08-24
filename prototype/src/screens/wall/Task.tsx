import { useState } from "react";
import { Check, Star } from "@phosphor-icons/react";
import { AVATARS } from "../../data/avatars";
import { ART } from "../../data/media";
import { CATALOG, taskSuccessPayload, useHousehold } from "../../data/store";
import type { Member, MemberId, Period } from "../../data/types";
import { WallBoardHeader, WallFab, WallShell } from "../../components/Shell";
import { DeviceFrame, Toast } from "../../components/DeviceFrame";
import { Pressable } from "../../components/Pressable";
import { PeriodGlyph } from "../../components/PeriodIcons";

const PERIODS: { id: Period; label: string; glyph: "sunrise" | "sun" | "moon" | "list-check" }[] = [
  { id: "morning", label: "Morning", glyph: "sunrise" },
  { id: "afternoon", label: "Afternoon", glyph: "sun" },
  { id: "evening", label: "Evening", glyph: "moon" },
  { id: "chores", label: "Chores", glyph: "list-check" },
];

function nextReward(stars: number) {
  const sorted = [...CATALOG].sort((a, b) => a.cost - b.cost);
  const target = sorted.find((r) => r.cost > stars) ?? sorted[sorted.length - 1];
  return { target, left: Math.max(0, target.cost - stars) };
}

function periodProgress(tasks: { assignee: string; period?: Period; status: string }[], memberId: string, period: Period) {
  const slice = tasks.filter((t) => t.assignee === memberId && t.period === period);
  if (!slice.length) return 0;
  return slice.filter((t) => t.status === "done").length / slice.length;
}

function StarChip({ value, color }: { value: string | number; color: string }) {
  return (
    <span className="star-chip" style={{ background: color }}>
      <Star size={12} weight="fill" color="white" />
      {value}
    </span>
  );
}

export function WallTask() {
  const { state, dispatch } = useHousehold();
  const [view, setView] = useState<"day" | "week">("day");
  const [period, setPeriod] = useState<Record<string, Period>>({
    dad: "morning",
    mom: "afternoon",
    alex: "evening",
    tim: "chores",
  });
  const grabs = state.tasks.filter((t) => t.status === "unclaimed");

  const finishPeriod = (id: Exclude<MemberId, "unassigned">, p: Period) => {
    const slice = state.tasks.filter((t) => t.assignee === id && t.period === p && t.status !== "done");
    if (!slice.length) return;
    slice.forEach((t) => dispatch({ type: "COMPLETE", taskId: t.id }));
    dispatch({
      type: "SET_SUCCESS",
      success: {
        kind: p === "chores" ? "chore" : p,
        memberId: id,
        title: slice[0]?.title ?? p,
        stars: p === "chores" ? 20 : 10,
        scope: "period",
      },
    });
  };

  const toggleTask = (taskId: string, memberId: Exclude<MemberId, "unassigned">) => {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task || task.status === "done" || task.status === "pending") return;
    dispatch({ type: "COMPLETE", taskId });
    const next = state.tasks.map((t) => (t.id === taskId ? { ...t, status: "done" as const } : t));
    dispatch({
      type: "SET_SUCCESS",
      success: taskSuccessPayload(task, memberId, next),
    });
  };

  return (
    <DeviceFrame kind="wall">
      <WallShell product="task" chrome="board">
        <WallBoardHeader title="Tasks" view={view} onView={setView} />
        <div className="task-board">
          <section className="task-col is-unassigned" data-enter>
            <div className="grab-head">
              <p>Up for Grabs</p>
              <span className="grab-orb" aria-hidden="true">
                <img className="grab-orb-crab" src={ART.crab} alt="" />
                <img className="grab-orb-star" src={ART.grabStar} alt="" />
              </span>
            </div>
            {grabs.map((t) => (
              <article key={t.id} className="grab-task">
                <div>
                  <strong>{t.title}</strong>
                  <div className="grab-task-meta">
                    <StarChip value={t.payout} color="var(--member-all)" />
                    <span>by Mom · Today</span>
                  </div>
                </div>
                <Pressable
                  className="claim-pill"
                  onClick={() => dispatch({ type: "CLAIM", taskId: t.id, memberId: "tim" })}
                >
                  Claim
                </Pressable>
              </article>
            ))}
          </section>
          {state.members.map((m) => (
            <MemberColumn
              key={m.id}
              member={m}
              period={period[m.id]}
              onPeriod={(p) => setPeriod((prev) => ({ ...prev, [m.id]: p }))}
              onFinish={() => finishPeriod(m.id, period[m.id])}
              onToggle={(id) => toggleTask(id, m.id)}
            />
          ))}
        </div>
        <WallFab />
        <Toast message={state.toast} onDone={() => dispatch({ type: "TOAST", message: null })} />
      </WallShell>
    </DeviceFrame>
  );
}

function MemberColumn({
  member,
  period,
  onPeriod,
  onFinish,
  onToggle,
}: {
  member: Member;
  period: Period;
  onPeriod: (p: Period) => void;
  onFinish: () => void;
  onToggle: (taskId: string) => void;
}) {
  const { state } = useHousehold();
  const goal = nextReward(member.stars);
  const list = state.tasks.filter((t) => t.assignee === member.id && (t.period ? t.period === period : period === "chores"));
  const finishCopy =
    period === "chores" ? "Finish your chores for" : `Finish ${period} for`;

  return (
    <section className="task-col" data-enter style={{ background: member.soft }}>
      <div className="member-head">
        <div className="member-head-row">
          <img className="avatar md" src={AVATARS[member.id]} alt="" />
          <strong>{member.name}</strong>
        </div>
        <div className="star-progress">
          <div className="star-track">
            <span style={{ width: `${Math.min(100, member.stars)}%`, background: member.color }} />
          </div>
          <StarChip value={`${member.stars}/100`} color={member.color} />
        </div>
        <p className="star-hint">
          <b>{goal.left} stars</b> to your next reward
        </p>
        <div className="period-tabs">
          {PERIODS.map((tab) => {
            const on = period === tab.id;
            const pct = periodProgress(state.tasks, member.id, tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                className={on ? "is-on" : ""}
                style={on ? { background: member.color } : undefined}
                onClick={() => onPeriod(tab.id)}
              >
                <PeriodGlyph name={tab.glyph} />
                <span>{tab.label}</span>
                <i className="period-bar">
                  <i style={{ width: `${Math.max(20, pct * 100)}%` }} />
                </i>
              </button>
            );
          })}
        </div>
        <Pressable className="finish-row" onClick={onFinish}>
          <span>{finishCopy}</span>
          <StarChip value={period === "chores" ? 20 : 10} color={member.color} />
        </Pressable>
      </div>
      {list.map((t) => {
        const done = t.status === "done";
        return (
          <button
            key={t.id}
            type="button"
            className={`time-task${done ? " is-done" : ""}`}
            style={
              done
                ? { background: member.color }
                : { background: member.soft, borderColor: member.color }
            }
            onClick={() => onToggle(t.id)}
          >
            <span className="time-task-art">
              <img src={t.kind === "chore" ? ART.walle : ART.cart} alt="" />
            </span>
            <div className="time-task-copy">
              <strong>{t.title}</strong>
              {t.time ? <span>{t.time}</span> : t.payout ? <span>★ {t.payout}</span> : null}
            </div>
            <span className={`task-check${done ? " is-on" : ""}`} style={{ borderColor: done ? "white" : member.color }}>
              {done ? <Check size={16} color={member.color} weight="bold" /> : null}
            </span>
          </button>
        );
      })}
    </section>
  );
}
