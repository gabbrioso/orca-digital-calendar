import { useNavigate } from "react-router-dom";
import { Star } from "@phosphor-icons/react";
import { AVATARS } from "../../data/avatars";
import { ART } from "../../data/media";
import { useHousehold } from "../../data/store";
import { WallShell } from "../../components/Shell";
import { Pressable } from "../../components/Pressable";
import { DeviceFrame, Toast } from "../../components/DeviceFrame";
import { CircularProgress, MemberProgress } from "../../components/CircularProgress";
import { DeadPressable, usePrototypeNotice } from "../../components/PrototypeNotice";

const GRAB_ART = [ART.grabWalk, ART.grabTrash, ART.grabParcel];

export function WallHomeBoard({ preview = false }: { preview?: boolean }) {
  const nav = useNavigate();
  const { state, dispatch } = useHousehold();
  const { unavailable } = usePrototypeNotice();
  const grabs = state.tasks.filter((t) => t.status === "unclaimed");

  return (
    <WallShell product="home" clock="07:30AM" preview={preview}>
      <div className="home-grid">
        <div className="home-left">
          <section className="hero-card" data-enter>
            <img className="sun" src={ART.sun} alt="" />
            <div className="hero-copy">
              <p className="hero-kicker">Top of the morning,</p>
              <p className="hero-title">Miller Family</p>
            </div>
            <div className="member-row">
              {state.members.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="member-cell"
                  onClick={() => !preview && nav("/wall/rewards")}
                >
                  <MemberProgress
                    src={AVATARS[m.id]}
                    name={m.name}
                    progress={Math.min(1, m.stars / 80)}
                    activeColor={m.color}
                    trackColor="rgba(255,255,255,0.28)"
                  />
                  <strong>{m.name}</strong>
                  <span className="pts">
                    <b>{m.stars} pts</b> to your next Reward
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="panel is-grabs" data-enter>
            <h3>Up for Grabs</h3>
            <div className="grab-row">
              {grabs.map((t, i) => (
                <article key={t.id} className="grab-card">
                  <div className="grab-top">
                    <span className="grab-kicker">tasks</span>
                    <span className="star-tag">
                      <Star size={12} weight="fill" color="white" />
                      {t.payout}
                    </span>
                  </div>
                  <div className="grab-body">
                    <span className="kameleon">
                      <img src={GRAB_ART[i] ?? ART.grabWalk} alt="" width={48} height={48} />
                    </span>
                    <p>{t.title}</p>
                  </div>
                  <Pressable
                    className="tonal"
                    onClick={() => dispatch({ type: "CLAIM", taskId: t.id, memberId: "tim" })}
                  >
                    Grab for {t.payout} Stars
                  </Pressable>
                </article>
              ))}
            </div>
          </section>

          <div className="duo" data-enter>
            <article className="panel rhythm">
              <div className="panel-head">
                <h3>Family Rhythm</h3>
                <Pressable className="tonal-chip" onClick={unavailable}>Week at a Glance</Pressable>
              </div>
              <div className="rhythm-meter">
                <CircularProgress
                  value={0.8}
                  size={139}
                  trackColor="#ede9fe"
                  activeColor="#7c3aed"
                >
                  <span className="rhythm-score">80</span>
                </CircularProgress>
              </div>
              <p>
                Good rhythm this week! The days felt steady, the chores got done, and the family showed up. Yay!
              </p>
            </article>
            <article className="panel goal">
              <div className="panel-head">
                <h3>Goal</h3>
                <Pressable className="tonal-chip" onClick={unavailable}>Edit Goal</Pressable>
              </div>
              <div className="goal-well">
                <img src={ART.goalWell} alt="" />
              </div>
              <p>
                One chore each.
                <br />
                One step for humanity.
                <br />
                Reach the stars!
              </p>
            </article>
          </div>
        </div>

        <aside className="today-col" data-enter>
          <div className="panel-head">
            <h3>Today</h3>
            <Pressable className="tonal-chip view-cal" onClick={unavailable}>View Calendar</Pressable>
          </div>
          <div className="today-events">
            <DeadPressable className="date-card">
              <span>Tuesday</span>
              <strong>17</strong>
              <em>July</em>
            </DeadPressable>
            <div className="all-day">
              <DeadPressable className="event-chip dad">Dad on leave (1/5)</DeadPressable>
              <DeadPressable className="event-chip alex">Alex’s Birthday 🎂</DeadPressable>
              <DeadPressable className="event-chip all">Pickup Party Food</DeadPressable>
            </div>
          </div>
          <div className="time-slots">
            <DeadPressable className="slot dad full">
              <strong>Dad Morning Meetings</strong>
              <span>8:30 - 9AM</span>
            </DeadPressable>
            <div className="slot-row">
              <DeadPressable className="slot dad">
                <strong>Dad on leave (1/5)</strong>
                <span>9:30 - 10:30 AM</span>
              </DeadPressable>
              <DeadPressable className="slot mom tall">
                <strong>Mom Yoga</strong>
                <span>9:30 - 11AM</span>
              </DeadPressable>
            </div>
            <div className="slot-row is-end">
              <DeadPressable className="slot alex party">
                <strong>Alex’s Birthday Party 🎂</strong>
                <span>12 - 4PM</span>
              </DeadPressable>
              <DeadPressable className="slot tim soccer">
                <strong>Tim Soccer</strong>
                <span>3 - 4PM</span>
              </DeadPressable>
            </div>
            <DeadPressable className="slot all dinner">
              <strong>Family Dinner at Grandparents</strong>
              <span>7 - 11PM</span>
            </DeadPressable>
            <span className="today-scroll" aria-hidden="true" />
          </div>
        </aside>
      </div>
      {preview ? null : <Toast message={state.toast} onDone={() => dispatch({ type: "TOAST", message: null })} />}
    </WallShell>
  );
}

export function WallHome() {
  return (
    <DeviceFrame kind="wall">
      <WallHomeBoard />
    </DeviceFrame>
  );
}
