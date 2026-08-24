import { useNavigate } from "react-router-dom";
import {
  Bell,
  List,
  CalendarBlank,
  Wrench,
  Heart,
  Sparkle,
  Images,
  ListChecks,
  ForkKnife,
  GearSix,
} from "@phosphor-icons/react";
import { AVATARS } from "../../data/avatars";
import { ART } from "../../data/media";
import { useHousehold } from "../../data/store";
import { PhoneShell } from "../../components/Shell";
import { Pressable } from "../../components/Pressable";
import { DeviceFrame, Toast } from "../../components/DeviceFrame";
import { MemberProgress } from "../../components/CircularProgress";
import { DeadPressable, usePrototypeNotice } from "../../components/PrototypeNotice";

const QUICK = [
  { label: "Calendar", icon: CalendarBlank, tint: "rgba(252,231,231,0.55)", color: "#ef4444" },
  { label: "Tasks", icon: Wrench, tint: "rgba(220,252,231,0.55)", color: "#16a34a", to: "/mobile/task" },
  { label: "Family", icon: Heart, tint: "rgba(254,243,199,0.55)", color: "#eab308" },
  { label: "Orcali", icon: Sparkle, tint: "rgba(219,234,254,0.55)", color: "#3b82f6" },
  { label: "Photos", icon: Images, tint: "rgba(219,234,254,0.55)", color: "#3b82f6" },
  { label: "Lists", icon: ListChecks, tint: "rgba(254,243,199,0.55)", color: "#eab308" },
  { label: "Meals", icon: ForkKnife, tint: "rgba(220,252,231,0.55)", color: "#16a34a" },
  { label: "Customize", icon: GearSix, tint: "rgba(252,231,231,0.55)", color: "#ef4444" },
];

export function MobileHomeBoard({ preview = false }: { preview?: boolean }) {
  const { state, dispatch } = useHousehold();
  const nav = useNavigate();
  const { unavailable } = usePrototypeNotice();
  const mom = state.members.find((m) => m.id === "mom");
  const pending = state.tasks.filter((t) => t.status === "pending");

  return (
    <PhoneShell product="home" preview={preview}>
      <section className="phone-hero" data-enter>
        <span className="hero-sun" aria-hidden="true" />
        <span className="hero-cloud left" aria-hidden="true" />
        <span className="hero-cloud right" aria-hidden="true" />
        <div className="phone-hero-bar">
          <Pressable className="icon-btn" aria-label="Notifications" onClick={unavailable}>
            <Bell size={24} color="white" />
          </Pressable>
          <span className="phone-mark" aria-hidden="true" />
          <Pressable className="icon-btn" aria-label="Menu" onClick={unavailable}>
            <List size={24} color="white" />
          </Pressable>
        </div>
        <p className="hero-kicker">Top of the morning,</p>
        <p className="hero-title">
          Mom
          <Sparkle className="mom-sparkle" size={16} weight="fill" color="#ef4444" />
        </p>
        <MemberProgress
          src={AVATARS.mom}
          name="Mom"
          progress={Math.min(1, (mom?.stars ?? 18) / 80)}
          activeColor="#ef4444"
          trackColor="rgba(255,255,255,0.32)"
        />
        <p className="pts">
          <b>{mom?.stars} pts</b> to your next Reward
        </p>
      </section>

      <section className="panel is-today" data-enter>
        <h3>A few small things</h3>
        <div className="mobile-grabs">
          <article className="grab-card is-mobile">
            <div className="grab-top">
              <span className="grab-kicker">Rewards</span>
              <span className="star-tag is-gold">100</span>
            </div>
            <div className="grab-body">
              <img className="kameleon-img" src={ART.robot} alt="" width={48} height={48} />
              <div>
                <p className="tiny">Toy claimed by</p>
                <p className="who">
                  Tim <img className="avatar xs" src={AVATARS.tim} alt="" />
                </p>
              </div>
            </div>
            <Pressable
              className="tonal"
              onClick={() => {
                const task = pending[0];
                if (!task) return;
                dispatch({ type: "APPROVE", taskId: task.id });
                if (task.assignee !== "unassigned") {
                  dispatch({
                    type: "SET_SUCCESS",
                    success: {
                      kind: "chore",
                      memberId: task.assignee,
                      title: task.title,
                      stars: task.payout || 10,
                      scope: "task",
                    },
                  });
                }
              }}
            >
              Approve
            </Pressable>
          </article>
          <article className="grab-card is-mobile">
            <div className="grab-top">
              <span className="grab-kicker">tasks</span>
              <span className="star-tag">10</span>
            </div>
            <div className="grab-body">
              <img className="kameleon-img" src={ART.cart} alt="" width={48} height={48} />
              <p>Buy Groceries</p>
            </div>
            <Pressable className="tonal" onClick={() => !preview && nav("/mobile/task")}>
              Assign to
            </Pressable>
          </article>
        </div>
      </section>

      <div className="quick-grid" data-enter>
        {QUICK.map((q) => {
          const Icon = q.icon;
          return (
            <Pressable
              key={q.label}
              className="quick-tile"
              style={{ background: q.tint, color: q.color }}
              onClick={() => {
                if (preview) return;
                if (q.to) nav(q.to);
                else unavailable();
              }}
            >
              <Icon size={24} weight="regular" color={q.color} />
              {q.label}
            </Pressable>
          );
        })}
      </div>

      <section className="panel" data-enter>
        <div className="panel-head">
          <h3>Today</h3>
          <Pressable className="tonal-chip" onClick={unavailable}>View Calendar</Pressable>
        </div>
        <div className="today-events is-phone">
          <DeadPressable className="date-card">
            <span>Tuesday</span>
            <strong>17</strong>
            <em>July</em>
          </DeadPressable>
          <div className="all-day">
            <DeadPressable className="event-chip dad">Dad on leave (1/5)</DeadPressable>
            <DeadPressable className="event-chip alex">Alex’s Birthday 🎂</DeadPressable>
            <DeadPressable className="event-chip all">Pickup Party Food</DeadPressable>
            <DeadPressable className="slot-line">
              <i style={{ background: "var(--member-mom)" }} />
              8:30 - 9AM <b>PTA School</b>
            </DeadPressable>
            <DeadPressable className="slot-line">
              <i style={{ background: "var(--member-tim)" }} />
              1:30 - 4PM <b>Soccer Practice</b>
            </DeadPressable>
          </div>
        </div>
      </section>

      <section className="panel" data-enter>
        <div className="panel-head">
          <h3>Check these out</h3>
          <Pressable className="tonal-chip" onClick={unavailable}>Shop Home Products</Pressable>
        </div>
        <article className="promo">
          <DeadPressable className="promo-thumb" aria-label="Shop Home Products" />
          <div>
            <p>Your Home Calendar is better with our newest Orcali Kids.</p>
            <Pressable className="tonal" onClick={unavailable}>Shop Home Products</Pressable>
          </div>
        </article>
        <article className="promo">
          <DeadPressable className="promo-thumb" aria-label="Learn more" />
          <div>
            <p>Refer a friend to get a free annual subscription.</p>
            <Pressable className="tonal" onClick={unavailable}>Learn More</Pressable>
          </div>
        </article>
        <article className="promo">
          <DeadPressable className="promo-thumb" aria-label="Learn more" />
          <div>
            <p>Refer a friend to get a free annual subscription.</p>
            <Pressable className="tonal" onClick={unavailable}>Learn More</Pressable>
          </div>
        </article>
      </section>
      {preview ? null : <Toast message={state.toast} onDone={() => dispatch({ type: "TOAST", message: null })} />}
    </PhoneShell>
  );
}

export function MobileHome() {
  return (
    <DeviceFrame kind="mobile">
      <MobileHomeBoard />
    </DeviceFrame>
  );
}
