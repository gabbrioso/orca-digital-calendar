import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, Star } from "@phosphor-icons/react";
import { AVATARS } from "../../data/avatars";
import { REWARD_ART } from "../../data/media";
import { CATALOG, useHousehold } from "../../data/store";
import type { Member, MemberId, RewardItem } from "../../data/types";
import { CircularProgress, MemberProgress } from "../../components/CircularProgress";
import { WallBoardHeader, WallFab, WallShell } from "../../components/Shell";
import { DeviceFrame, Toast } from "../../components/DeviceFrame";
import { Pressable } from "../../components/Pressable";
import { Overlay } from "../../components/Overlay";
import { DeadPressable, usePrototypeNotice } from "../../components/PrototypeNotice";
import { useState } from "react";

function RewardArt({ id }: { id: string }) {
  return (
    <span className="reward-art">
      <img src={REWARD_ART[id] ?? REWARD_ART.ice} alt="" width={48} height={48} />
    </span>
  );
}

function nextGoal(stars: number) {
  const sorted = [...CATALOG].sort((a, b) => a.cost - b.cost);
  const target = sorted.find((r) => r.cost > stars) ?? sorted[sorted.length - 1];
  return { target, left: Math.max(0, target.cost - stars) };
}

function StarChip({ value }: { value: string | number }) {
  return (
    <span className="star-chip" style={{ background: "var(--reward-points)" }}>
      <Star size={12} weight="fill" color="white" />
      {value}
    </span>
  );
}

function cardsFor(id: MemberId): RewardItem[] {
  if (id === "tim") return [CATALOG[0], CATALOG[2], CATALOG[3]];
  if (id === "alex") return [CATALOG[0], CATALOG[2], CATALOG[4]];
  if (id === "dad") return [CATALOG[2], CATALOG[0]];
  return [CATALOG[1], CATALOG[2]];
}

export function WallRewards() {
  const nav = useNavigate();
  const { state, dispatch } = useHousehold();
  const { unavailable } = usePrototypeNotice();
  const [confirm, setConfirm] = useState<{ memberId: Exclude<MemberId, "unassigned">; reward: RewardItem } | null>(null);
  const kids = [...state.members.filter((m) => m.role === "kid")].sort((a, b) => b.stars - a.stars);
  const parents = state.members.filter((m) => m.role === "parent");

  return (
    <DeviceFrame kind="wall">
      <WallShell product="rewards" chrome="board">
        <WallBoardHeader title="Rewards" view="none" />
        <div className="reward-board">
          <section className="leader-col" data-enter>
            <div className="leader-copy">
              <h3>This week’s leaderboard</h3>
              <p>Check out your household’s leaderboard.</p>
            </div>
            <p className="leader-kicker">KIDS</p>
            {kids.map((m, i) => (
              <Pressable
                key={m.id}
                className="leader-row"
                style={{ background: m.soft }}
                onClick={() => (m.id === "alex" ? nav("/wall/rewards/alex") : unavailable())}
              >
                <i style={{ background: m.color }} />
                <b>{i + 1}</b>
                <img className="avatar xs" src={AVATARS[m.id]} alt="" />
                <span>{m.name}</span>
                <StarChip value={m.stars} />
              </Pressable>
            ))}
            <p className="leader-kicker">PARENTS</p>
            {parents.map((m) => (
              <Pressable key={m.id} className="leader-row" style={{ background: m.soft }} onClick={unavailable}>
                <i style={{ background: m.color }} />
                <b>—</b>
                <img className="avatar xs" src={AVATARS[m.id]} alt="" />
                <span>{m.name}</span>
                <StarChip value={m.stars} />
              </Pressable>
            ))}
            <Pressable className="catalog-btn" onClick={unavailable}>View Rewards Catalog</Pressable>
          </section>
          {state.members.map((m) => (
            <MemberRewards
              key={m.id}
              member={m}
              onOpen={() => (m.id === "alex" ? nav("/wall/rewards/alex") : unavailable())}
              onRedeem={(reward) => setConfirm({ memberId: m.id, reward })}
            />
          ))}
        </div>
        <WallFab />
        {confirm ? (
          <Overlay variant="dialog" onClose={() => setConfirm(null)}>
            <CheckCircle size={40} color="var(--green-600)" weight="fill" />
            <h3>Done with this?</h3>
            <p className="meta">
              Redeem {confirm.reward.title} for {confirm.reward.cost} stars from {confirm.memberId}?
            </p>
            <div className="row" style={{ justifyContent: "center", marginTop: 16 }}>
              <Pressable className="pill btn-ghost" onClick={() => setConfirm(null)}>
                Cancel
              </Pressable>
              <Pressable
                className="pill btn-solid"
                onClick={() => {
                  dispatch({ type: "REDEEM", memberId: confirm.memberId, rewardId: confirm.reward.id });
                  setConfirm(null);
                }}
              >
                Redeem
              </Pressable>
            </div>
          </Overlay>
        ) : null}
        <Toast message={state.toast} onDone={() => dispatch({ type: "TOAST", message: null })} />
      </WallShell>
    </DeviceFrame>
  );
}

function MemberRewards({
  member,
  onOpen,
  onRedeem,
}: {
  member: Member;
  onOpen: () => void;
  onRedeem: (reward: RewardItem) => void;
}) {
  const { state } = useHousehold();
  const goal = nextGoal(member.stars);
  return (
    <section className="reward-col" data-enter style={{ background: member.soft }}>
      <button type="button" className="member-head" onClick={onOpen}>
        <div className="member-head-row">
          <img className="avatar md" src={AVATARS[member.id]} alt="" />
          <strong>{member.name}</strong>
        </div>
        <div className="star-progress">
          <div className="star-track">
            <span style={{ width: `${Math.min(100, member.stars)}%`, background: member.color }} />
          </div>
          <span className="star-chip" style={{ background: member.color }}>
            <Star size={12} weight="fill" color="white" />
            {member.stars}
          </span>
        </div>
        <p className="star-hint">
          <b>{goal.left} stars</b> to {goal.target.title}
        </p>
      </button>
      {cardsFor(member.id).map((r) => {
        const can = member.stars >= r.cost;
        const just = (state.redeemed[member.id] ?? []).includes(r.id);
        return (
          <article key={r.id} className="wall-reward-card">
            <RewardArt id={r.id} />
            <strong>{r.title}</strong>
            {can ? (
              <StarChip value={r.cost} />
            ) : (
              <div className="reward-meter">
                <div className="star-track is-wide">
                  <span style={{ width: `${Math.min(100, (member.stars / r.cost) * 100)}%`, background: member.color }} />
                </div>
                <em>
                  {member.stars}/{r.cost}
                </em>
              </div>
            )}
            {just ? (
              <DeadPressable className="tonal is-disabled">Just redeemed</DeadPressable>
            ) : can ? (
              <Pressable className="tonal" onClick={() => onRedeem(r)}>
                Redeem
              </Pressable>
            ) : (
              <DeadPressable className="tonal is-disabled">Redeem</DeadPressable>
            )}
          </article>
        );
      })}
    </section>
  );
}

export function WallRewardsAlex() {
  const nav = useNavigate();
  const { state, dispatch } = useHousehold();
  const { unavailable } = usePrototypeNotice();
  const alex = state.members.find((m) => m.id === "alex")!;
  const now = CATALOG.filter((r) => alex.stars >= r.cost && r.cost <= 30);
  const almost = CATALOG.filter((r) => alex.stars < r.cost && r.cost <= 80);
  const later = CATALOG.filter((r) => r.cost >= 100);
  const [confirm, setConfirm] = useState<RewardItem | null>(null);

  return (
    <DeviceFrame kind="wall">
      <WallShell product="rewards" chrome="board">
        <WallBoardHeader title="Alex’s Rewards" view="none" />
        <div className="alex-board">
          <aside className="alex-side" data-enter>
            <Pressable className="alex-back" aria-label="Back" onClick={() => nav("/wall/rewards")}>
              <ArrowLeft size={24} color="#111" />
            </Pressable>
            <MemberProgress
              src={AVATARS.alex}
              name="Alex"
              progress={Math.min(1, alex.stars / 80)}
              size={120}
              avatar={80}
              activeColor="var(--member-alex)"
              trackColor="#dcfce7"
            />
            <strong className="alex-name">Alex</strong>
            <div className="star-progress">
              <div className="star-track">
                <span style={{ width: `${alex.stars}%`, background: "var(--member-alex)" }} />
              </div>
              <StarChip value={alex.stars} />
            </div>
            <h3>You can get these now</h3>
            {now.map((r) => {
              return (
                <article key={r.id} className="wall-reward-card">
                  <RewardArt id={r.id} />
                  <strong>{r.title}</strong>
                  <StarChip value={r.cost} />
                  <Pressable className="tonal" onClick={() => setConfirm(r)}>
                    Redeem
                  </Pressable>
                </article>
              );
            })}
            <div className="streak-card">
              <CircularProgress value={1} size={88} activeColor="var(--member-alex)" trackColor="#dcfce7">
                <span className="rhythm-score is-sm">5</span>
              </CircularProgress>
              <p>5 days. No household leaderboard. New kids do not start last.</p>
              <div className="chip-row">
                <Pressable className="tonal-chip" onClick={unavailable}>Learn more</Pressable>
              </div>
            </div>
          </aside>
          <div className="alex-main" data-enter>
            <h3>Almost yours</h3>
            <div className="alex-grid">
              {almost.map((r) => {
                return (
                  <article key={r.id} className="wall-reward-card">
                    <RewardArt id={r.id} />
                    <strong>{r.title}</strong>
                    <div className="reward-meter">
                      <div className="star-track is-wide">
                        <span style={{ width: `${Math.min(100, (alex.stars / r.cost) * 100)}%`, background: "var(--member-alex)" }} />
                      </div>
                      <em>
                        {alex.stars}/{r.cost}
                      </em>
                    </div>
                    <DeadPressable className="tonal is-disabled">Redeem</DeadPressable>
                  </article>
                );
              })}
            </div>
            <h3>Keep going</h3>
            <div className="alex-grid">
              {later.slice(0, 2).map((r) => {
                return (
                  <DeadPressable key={r.id} className="wall-reward-card">
                    <RewardArt id={r.id} />
                    <strong>{r.title}</strong>
                    <div className="reward-meter">
                      <div className="star-track is-wide">
                        <span style={{ width: `${Math.min(100, (alex.stars / r.cost) * 100)}%`, background: "var(--member-alex)" }} />
                      </div>
                      <em>
                        {alex.stars}/{r.cost}
                      </em>
                    </div>
                  </DeadPressable>
                );
              })}
            </div>
            <h3>Rewards for you</h3>
            <p className="meta">Own streak, not a household leaderboard.</p>
          </div>
        </div>
        {confirm ? (
          <Overlay variant="dialog" onClose={() => setConfirm(null)}>
            <h3>Done with this?</h3>
            <p className="meta">
              Redeem {confirm.title} for {confirm.cost} stars?
            </p>
            <div className="row" style={{ justifyContent: "center", marginTop: 12 }}>
              <Pressable className="pill btn-ghost" onClick={() => setConfirm(null)}>
                Cancel
              </Pressable>
              <Pressable
                className="pill btn-solid"
                onClick={() => {
                  dispatch({ type: "REDEEM", memberId: "alex", rewardId: confirm.id });
                  setConfirm(null);
                }}
              >
                Redeem
              </Pressable>
            </div>
          </Overlay>
        ) : null}
        <Toast message={state.toast} onDone={() => dispatch({ type: "TOAST", message: null })} />
      </WallShell>
    </DeviceFrame>
  );
}

export function WallRewardsRedeemed() {
  return <WallRewards />;
}
