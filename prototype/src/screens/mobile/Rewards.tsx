import { Bell, List, Star } from "@phosphor-icons/react";
import { AVATARS } from "../../data/avatars";
import { REWARD_ART } from "../../data/media";
import { CATALOG, useHousehold } from "../../data/store";
import { PhoneShell } from "../../components/Shell";
import { DeviceFrame, Toast } from "../../components/DeviceFrame";
import { Pressable } from "../../components/Pressable";
import { Overlay } from "../../components/Overlay";
import { CircularProgress } from "../../components/CircularProgress";
import { DeadPressable, usePrototypeNotice } from "../../components/PrototypeNotice";
import { useState } from "react";

export function MobileRewards() {
  const { state, dispatch } = useHousehold();
  const { unavailable } = usePrototypeNotice();
  const mom = state.members.find((m) => m.id === "mom")!;
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const pending = CATALOG.find((r) => r.id === confirmId);
  const family = CATALOG.slice(0, 4);

  return (
    <DeviceFrame kind="mobile">
      <PhoneShell product="rewards">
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
            <p>REWARDS</p>
            <strong>Mom</strong>
          </div>
          <Pressable className="tonal is-mom" onClick={unavailable}>Add Reward</Pressable>
        </div>
        <div className="explainer" data-enter>
          <strong>You manage the whole Rewards catalog.</strong>
          <p>Add, edit, or remove rewards. You can also set the reward value when you create them, same as chores.</p>
        </div>
        <div className="section-h" data-enter>
          <h3>For the family</h3>
          <Pressable className="catalog-mini" onClick={unavailable}>View Rewards Catalog</Pressable>
        </div>
        <div className="reward-grid" data-enter>
          {family.map((r) => {
            const can = mom.stars >= r.cost;
            return (
              <article key={r.id} className="phone-reward-card">
                <span className="reward-art">
                  <img src={REWARD_ART[r.id] ?? REWARD_ART.ice} alt="" width={48} height={48} />
                </span>
                <strong>{r.title}</strong>
                <span className="star-chip" style={{ background: "var(--reward-points)" }}>
                  <Star size={12} weight="fill" color="white" />
                  {r.cost}
                </span>
                {can ? (
                  <Pressable className="tonal" onClick={() => setConfirmId(r.id)}>
                    Redeem
                  </Pressable>
                ) : (
                  <DeadPressable className="tonal is-disabled">Redeem</DeadPressable>
                )}
              </article>
            );
          })}
        </div>
        <Pressable className="tonal" data-enter onClick={unavailable}>
          View All
        </Pressable>

        <article className="rhythm-card" data-enter>
          <strong>Your family rhythm</strong>
          <div className="rhythm-inline">
            <CircularProgress value={0.8} size={72} activeColor="#7c3aed" trackColor="#ede9fe">
              <span className="rhythm-score is-sm">80</span>
            </CircularProgress>
            <p>5 days showing up. Good rhythm this week!</p>
          </div>
        </article>

        <h3 data-enter>Send Gifts</h3>
        <div className="who-row" data-enter>
          {(["dad", "alex", "tim"] as const).map((id) => (
            <button
              key={id}
              type="button"
              className={state.giftTo === id ? "is-on" : ""}
              onClick={() => dispatch({ type: "SET_GIFT", to: id })}
            >
              <img className="avatar sm" src={AVATARS[id]} alt="" /> {id === "dad" ? "Dad" : id === "alex" ? "Alex" : "Tim"}
            </button>
          ))}
        </div>
        <div className="field" data-enter>
          <label htmlFor="gift">Stars to send</label>
          <input
            id="gift"
            type="number"
            value={state.giftAmount}
            onChange={(e) => dispatch({ type: "SET_GIFT", amount: Number(e.target.value) })}
          />
        </div>
        <Pressable
          data-enter
          className="tonal"
          onClick={() => dispatch({ type: "GIFT", to: state.giftTo, amount: state.giftAmount })}
        >
          Send to {state.giftTo === "dad" ? "Dad" : state.giftTo === "alex" ? "Alex" : "Tim"}
        </Pressable>

        <div className="section-h" data-enter>
          <h3>History</h3>
          <Pressable className="link" onClick={unavailable}>View All History</Pressable>
        </div>
        {state.history.map((h) => (
          <DeadPressable key={h.id} className="history-row" data-enter>
            <div>
              <strong>{h.label}</strong>
              <div className="meta">{h.when}</div>
            </div>
            <span className={h.stars < 0 ? "is-spend" : "is-earn"}>
              {h.stars > 0 ? "+" : ""}
              {h.stars} stars
            </span>
          </DeadPressable>
        ))}
        <Toast message={state.toast} onDone={() => dispatch({ type: "TOAST", message: null })} />
        {pending ? (
          <Overlay variant="dialog" onClose={() => setConfirmId(null)}>
            <h3>Done with this?</h3>
            <p className="meta">
              Redeem {pending.title} for {pending.cost} stars? Mom currently has {mom.stars}.
            </p>
            <div className="row" style={{ justifyContent: "center", marginTop: 12 }}>
              <Pressable className="pill btn-ghost" onClick={() => setConfirmId(null)}>
                Cancel
              </Pressable>
              <Pressable
                className="pill btn-solid"
                onClick={() => {
                  dispatch({ type: "REDEEM", memberId: "mom", rewardId: pending.id });
                  setConfirmId(null);
                }}
              >
                Redeem
              </Pressable>
            </div>
          </Overlay>
        ) : null}
      </PhoneShell>
    </DeviceFrame>
  );
}
