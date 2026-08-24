import { useRef, useState } from "react";
import { Bell, List } from "@phosphor-icons/react";
import { useGSAP } from "../../lib/gsap";
import { gsap } from "../../lib/gsap";
import { reducedMotion } from "../../lib/motion";
import { taskSuccessPayload, useHousehold } from "../../data/store";
import type { MemberId, TaskFilter } from "../../data/types";
import { PhoneShell } from "../../components/Shell";
import { DeviceFrame, Toast } from "../../components/DeviceFrame";
import { Pressable } from "../../components/Pressable";
import { Overlay } from "../../components/Overlay";
import { AVATARS } from "../../data/avatars";
import { usePrototypeNotice } from "../../components/PrototypeNotice";

const FILTERS: { id: TaskFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mine", label: "Mine" },
  { id: "unclaimed", label: "Unclaimed" },
  { id: "pending", label: "Pending" },
  { id: "done", label: "Done" },
];

const NAMES: Record<string, string> = {
  dad: "Dad",
  mom: "Mom",
  alex: "Alex",
  tim: "Tim",
  unassigned: "Unassigned",
};

export function MobileTask() {
  const { state, dispatch } = useHousehold();
  const { unavailable } = usePrototypeNotice();
  const list = useRef<HTMLDivElement>(null);
  const [sheet, setSheet] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [title, setTitle] = useState("Walk Bugs in the Park");
  const [who, setWho] = useState<MemberId>("unassigned");
  const [payout, setPayout] = useState(5);

  useGSAP(
    () => {
      if (!list.current || reducedMotion()) return;
      gsap.fromTo(
        list.current.querySelectorAll("[data-task]"),
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.38, ease: "mdDecel", overwrite: "auto" },
      );
    },
    { dependencies: [state.filter] },
  );

  const mine = state.tasks.filter((t) => t.assignee === "mom");
  const unclaimed = state.tasks.filter((t) => t.status === "unclaimed");
  const created = state.tasks.filter((t) => t.createdBy === "mom" && t.assignee !== "mom");
  const pending = state.tasks.filter((t) => t.status === "pending");
  const showAll = state.filter === "all";

  const visible = state.tasks.filter((t) => {
    if (state.filter === "all") return false;
    if (state.filter === "mine") return t.assignee === "mom";
    if (state.filter === "unclaimed") return t.status === "unclaimed";
    if (state.filter === "pending") return t.status === "pending";
    return t.status === "done";
  });

  const statusLabel = (status: string) => {
    if (status === "unclaimed") return "Unclaimed";
    if (status === "pending") return "Pending";
    if (status === "done") return "Done";
    return "Claimed";
  };

  return (
    <DeviceFrame kind="mobile">
      <PhoneShell product="task">
        <div className="phone-top" data-enter>
          <img className="avatar sm" src={AVATARS.mom} alt="" />
          <div className="phone-top-actions">
            <Pressable className="icon-btn" aria-label="Notifications" onClick={unavailable}>
              <Bell size={24} color="#111" />
            </Pressable>
            <Pressable className="icon-btn" aria-label="Menu" onClick={unavailable}>
              <List size={24} color="#111" />
            </Pressable>
          </div>
        </div>
        <div className="inner-header" data-enter>
          <img className="avatar md" src={AVATARS.mom} alt="" />
          <div>
            <p>TASKS</p>
            <strong>Mom</strong>
          </div>
          <Pressable className="tonal is-mom" onClick={() => setSheet(true)}>
            Create Task
          </Pressable>
        </div>
        <div className="filters" data-enter>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-chip${state.filter === f.id ? " is-mom" : ""}`}
              onClick={() => dispatch({ type: "SET_FILTER", filter: f.id })}
            >
              {f.label}
            </button>
          ))}
        </div>

        {state.filter !== "mine" && pending.length > 0 ? (
          pending.map((t) => (
            <article key={t.id} className="approval-card" data-enter>
              <p className="approval-kicker">NEEDS A LOOK</p>
              <div className="approval-who">
                <img className="avatar sm" src={AVATARS[t.assignee === "unassigned" ? "tim" : t.assignee]} alt="" />
                <strong>
                  {NAMES[t.assignee]} finished {t.title.replace(" in the Park", "")}
                </strong>
              </div>
              <p className="star-hint">
                <b>{t.payout} stars</b> waiting on you
              </p>
              <div className="approval-actions">
                <Pressable className="pill btn-ghost grow" onClick={() => dispatch({ type: "REJECT", taskId: t.id })}>
                  Reject
                </Pressable>
                <Pressable
                  className="tonal grow"
                  onClick={() => {
                    dispatch({ type: "APPROVE", taskId: t.id });
                    if (t.assignee !== "unassigned") {
                      dispatch({
                        type: "SET_SUCCESS",
                        success: {
                          kind: "chore",
                          memberId: t.assignee,
                          title: t.title,
                          stars: t.payout || 10,
                          scope: "task",
                        },
                      });
                    }
                  }}
                >
                  Approve
                </Pressable>
              </div>
            </article>
          ))
        ) : null}

        {showAll ? (
          <div ref={list}>
            <p className="section-label" data-enter>
              Your Tasks
            </p>
            {mine.map((t) => (
              <MobileTaskCard
                key={t.id}
                title={t.title}
                status={statusLabel(t.status)}
                payout={t.payout}
                assignee={t.assignee}
                color="var(--member-mom)"
                action={t.status === "claimed" ? "Complete" : undefined}
                onAction={() => setConfirmId(t.id)}
              />
            ))}
            <p className="section-label" data-enter>
              Unclaimed
            </p>
            {unclaimed.map((t) => (
              <MobileTaskCard
                key={t.id}
                title={t.title}
                status="Unclaimed"
                payout={t.payout}
                assignee="unassigned"
                color="var(--member-all)"
              />
            ))}
            <p className="section-label" data-enter>
              Created by You
            </p>
            {created.map((t) => (
              <MobileTaskCard
                key={t.id}
                title={t.title}
                status={statusLabel(t.status)}
                payout={t.payout}
                assignee={t.assignee}
                color={t.assignee === "tim" ? "var(--member-tim)" : t.assignee === "alex" ? "var(--member-alex)" : "var(--member-dad)"}
              />
            ))}
          </div>
        ) : (
          <div ref={list}>
            {visible.map((t) => (
              <MobileTaskCard
                key={t.id}
                title={t.title}
                status={statusLabel(t.status)}
                payout={t.payout}
                assignee={t.assignee}
                color={
                  t.assignee === "mom"
                    ? "var(--member-mom)"
                    : t.assignee === "dad"
                      ? "var(--member-dad)"
                      : t.assignee === "alex"
                        ? "var(--member-alex)"
                        : t.assignee === "tim"
                          ? "var(--member-tim)"
                          : "var(--member-all)"
                }
                action={t.status === "claimed" && t.assignee === "mom" ? "Complete" : undefined}
                onAction={() => setConfirmId(t.id)}
              />
            ))}
          </div>
        )}

        {sheet ? (
          <Overlay variant="sheet" onClose={() => setSheet(false)}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                dispatch({ type: "CREATE", title, assignee: who, payout });
                setSheet(false);
              }}
            >
              <h3 style={{ marginTop: 0 }}>Create Task</h3>
              <p className="meta">Just a title and who. Date, time, and stars are optional.</p>
              <div className="field">
                <label htmlFor="title">Title</label>
                <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <p className="meta">Who is it for</p>
              <div className="who-row">
                {(["unassigned", "dad", "mom", "alex", "tim"] as MemberId[]).map((id) => (
                  <button key={id} type="button" className={who === id ? "is-on" : ""} onClick={() => setWho(id)}>
                    {NAMES[id]}
                  </button>
                ))}
              </div>
              <div className="field" style={{ marginTop: 12 }}>
                <label htmlFor="stars">Rewards (optional)</label>
                <input id="stars" type="number" value={payout} onChange={(e) => setPayout(Number(e.target.value))} />
              </div>
              <div className="row">
                <Pressable className="pill btn-ghost grow" onClick={() => setSheet(false)}>
                  Cancel
                </Pressable>
                <button className="pill btn-solid grow" type="submit">
                  Create Task
                </button>
              </div>
            </form>
          </Overlay>
        ) : null}

        {confirmId ? (
          <Overlay variant="dialog" onClose={() => setConfirmId(null)}>
            <h3>Done with this?</h3>
            <p className="meta">This is the seam where parent approval hangs for kids later.</p>
            <div className="row" style={{ justifyContent: "center", marginTop: 12 }}>
              <Pressable className="pill btn-ghost" onClick={() => setConfirmId(null)}>
                Not yet
              </Pressable>
              <Pressable
                className="pill btn-solid"
                onClick={() => {
                  const task = state.tasks.find((t) => t.id === confirmId);
                  dispatch({ type: "COMPLETE", taskId: confirmId });
                  if (task && task.assignee !== "unassigned") {
                    const next = state.tasks.map((t) =>
                      t.id === confirmId ? { ...t, status: "done" as const } : t,
                    );
                    dispatch({
                      type: "SET_SUCCESS",
                      success: taskSuccessPayload(task, task.assignee, next),
                    });
                  }
                  setConfirmId(null);
                }}
              >
                Complete
              </Pressable>
            </div>
          </Overlay>
        ) : null}
        <Toast message={state.toast} onDone={() => dispatch({ type: "TOAST", message: null })} />
      </PhoneShell>
    </DeviceFrame>
  );
}

function MobileTaskCard({
  title,
  status,
  payout,
  assignee,
  color,
  action,
  onAction,
}: {
  title: string;
  status: string;
  payout: number;
  assignee: string;
  color: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <article data-task className="mobile-task-card">
      <div className="mobile-task-chips">
        <span className="filter-chip">{status}</span>
        <span className="star-tag is-gold">{payout}</span>
      </div>
      <div className="mobile-task-body">
        <i style={{ background: color }} />
        <div>
          <strong>{title}</strong>
          <p>Created by Mom</p>
          {assignee !== "unassigned" ? (
            <div className="row">
              <img className="avatar xs" src={AVATARS[assignee as keyof typeof AVATARS]} alt="" />
              <span>{NAMES[assignee]}</span>
            </div>
          ) : (
            <span className="meta">Unassigned</span>
          )}
        </div>
      </div>
      {action ? (
        <Pressable className="tonal" onClick={onAction}>
          {action}
        </Pressable>
      ) : null}
    </article>
  );
}
