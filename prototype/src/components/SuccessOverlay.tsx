import { useRef } from "react";
import { Check, Gift, PawPrint, Star, Sun } from "@phosphor-icons/react";
import { gsap, useGSAP } from "../lib/gsap";
import { reducedMotion, spawnBurst } from "../lib/motion";
import type { SuccessPayload } from "../data/store";
import { MEMBERS } from "../data/store";
import { AVATARS } from "../data/avatars";

const COPY: Record<
  Exclude<SuccessPayload["kind"], "redeem">,
  { adult: string; kid: (name: string, title: string) => string }
> = {
  morning: { adult: "Morning's in the bag!", kid: (n) => `You crushed morning, ${n}!` },
  afternoon: { adult: "Afternoon is handled!", kid: (n) => `Afternoon win, ${n}!` },
  evening: { adult: "Evening is wrapped up!", kid: (n) => `Evening is done, ${n}!` },
  chore: {
    adult: "That's done.",
    kid: (n, title) => `Good job ${n}!\nYou finished ${title}!`,
  },
};

function linesFor(payload: SuccessPayload, name: string, role: "parent" | "kid") {
  if (payload.kind === "redeem") {
    return role === "kid"
      ? [`It's yours, ${name}!`, payload.title]
      : [`Redeemed for ${name}.`, payload.title];
  }
  if (payload.kind === "chore") {
    return role === "kid"
      ? [`Good job ${name}!`, `You finished ${payload.title}!`]
      : ["That's done.", payload.title];
  }
  if (payload.scope === "period") {
    const block = COPY[payload.kind];
    return (role === "kid" ? block.kid(name, payload.title) : block.adult).split("\n");
  }
  return role === "kid" ? [`Nice work, ${name}!`, payload.title] : ["That's done.", payload.title];
}

export function SuccessOverlay({
  payload,
  onClose,
}: {
  payload: SuccessPayload;
  onClose: () => void;
}) {
  const root = useRef<HTMLButtonElement>(null);
  const burst = useRef<HTMLDivElement>(null);
  const member = MEMBERS.find((m) => m.id === payload.memberId)!;
  const redeem = payload.kind === "redeem";
  const lines = linesFor(payload, member.name, member.role);
  const bg = member.color;

  useGSAP(
    () => {
      if (!root.current) return;
      const sparkles = root.current.querySelectorAll(".sparkle");
      const pluses = root.current.querySelectorAll(".sparkle-plus");
      const orb = root.current.querySelector(".icon-orb");
      const rings = root.current.querySelectorAll(".success-ring");
      const words = root.current.querySelectorAll(".success-word");
      const chip = root.current.querySelector(".star-chip");
      const orbit = root.current.querySelector(".success-orbit");
      if (reducedMotion()) {
        gsap.set([orb, words, sparkles, pluses, chip, rings], { autoAlpha: 1, scale: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "mdDecel" } });
      tl.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.22 })
        .fromTo(
          rings,
          { scale: 0.35, autoAlpha: 0.55 },
          { scale: 2.35, autoAlpha: 0, duration: 1.15, stagger: 0.12, ease: "mdDecel" },
          0.02,
        )
        .fromTo(
          orb,
          { scale: 0.4, y: 36, rotation: -18, autoAlpha: 0 },
          { scale: 1, y: 0, rotation: 0, autoAlpha: 1, duration: 0.72, ease: "back.out(1.8)" },
          0.05,
        )
        .fromTo(
          words,
          { y: 28, autoAlpha: 0, rotateX: -40 },
          { y: 0, autoAlpha: 1, rotateX: 0, stagger: 0.045, duration: 0.48 },
          0.18,
        )
        .fromTo(
          chip,
          { scale: 0.6, autoAlpha: 0, y: 16 },
          { scale: 1, autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(2)" },
          0.32,
        )
        .fromTo(
          sparkles,
          { scale: 0, autoAlpha: 0, rotation: -24 },
          { scale: 1, autoAlpha: 1, rotation: 0, stagger: 0.01, duration: 0.42, ease: "back.out(2.2)" },
          0.06,
        )
        .fromTo(
          pluses,
          { scale: 0, autoAlpha: 0 },
          { scale: 1, autoAlpha: 0.9, stagger: 0.018, duration: 0.35, ease: "back.out(2)" },
          0.1,
        );

      gsap.to(orb, {
        y: -10,
        duration: 1.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 0.8,
      });
      if (orbit) {
        gsap.to(orbit, { rotation: 360, duration: 7.5, repeat: -1, ease: "none" });
        gsap.to(".orbit-star", {
          scale: 1.18,
          duration: 0.9,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          stagger: 0.12,
        });
      }
      gsap.to(sparkles, {
        rotation: "+=36",
        y: "+=12",
        duration: 1.7,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.04, from: "random" },
      });
      gsap.to(pluses, {
        rotation: "+=16",
        y: "-=10",
        duration: 2.1,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.05, from: "edges" },
      });
      if (burst.current) {
        const colors = redeem
          ? ["#fff", "#fde68a", "#fbbf24", "#f59e0b", "#bfdbfe", member.color]
          : ["#fff", "#fde68a", "#bbf7d0", "#bfdbfe", "#fecaca", member.color];
        spawnBurst(burst.current, colors, redeem ? 88 : 64);
      }
    },
    { scope: root, dependencies: [payload.kind, payload.memberId, payload.title] },
  );

  return (
    <button type="button" className={`success${redeem ? " is-redeem" : ""}`} ref={root} onClick={onClose} style={{ background: bg }}>
      <div ref={burst} className="confetti-layer" style={{ position: "absolute", inset: 0 }} />
      <span className="success-ring" />
      <span className="success-ring" />
      <span className="success-ring" />
      {Array.from({ length: 22 }).map((_, i) => (
        <span
          key={`s-${i}`}
          className="sparkle"
          style={{
            left: `${6 + ((i * 17) % 88)}%`,
            top: `${8 + ((i * 29) % 82)}%`,
            width: 8 + (i % 4) * 4,
            height: 8 + (i % 4) * 4,
            background: ["#fff", "#fde68a", "#fecaca", "#bbf7d0", "#bfdbfe"][i % 5],
          }}
        />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={`p-${i}`}
          className="sparkle-plus"
          style={{
            left: `${10 + ((i * 23) % 80)}%`,
            top: `${14 + ((i * 31) % 72)}%`,
          }}
        />
      ))}
      <div className="success-core">
        <div className="orb-wrap">
          {redeem ? (
            <div className="success-orbit" aria-hidden="true">
              <Star className="orbit-star" size={28} weight="fill" color="#fde68a" style={{ top: 0, left: "50%" }} />
              <Star className="orbit-star" size={22} weight="fill" color="#fff" style={{ right: 0, top: "50%" }} />
              <Star className="orbit-star" size={26} weight="fill" color="#fbbf24" style={{ bottom: 0, left: "50%" }} />
              <Star className="orbit-star" size={20} weight="fill" color="#fff" style={{ left: 0, top: "50%" }} />
            </div>
          ) : null}
          <div className="icon-orb" style={{ background: payload.kind === "chore" || redeem ? member.soft : "white" }}>
            {redeem ? (
              member.role === "kid" ? (
                <img className="avatar lg" src={AVATARS[member.id]} alt="" />
              ) : (
                <Gift size={96} color={member.color} weight="fill" />
              )
            ) : payload.kind === "chore" && member.role === "kid" ? (
              <img className="avatar lg" src={AVATARS[member.id]} alt="" />
            ) : payload.kind === "chore" ? (
              <PawPrint size={96} color={member.color} weight="fill" />
            ) : payload.kind === "morning" ? (
              <Sun size={96} color={member.color} weight="fill" />
            ) : (
              <Check size={96} color={member.color} weight="bold" />
            )}
          </div>
        </div>
        <h2>
          {lines.map((line, li) => (
            <span key={`${li}-${line}`} className="success-line">
              {line.split(" ").map((word, wi) => (
                <span key={`${li}-${wi}`} className="success-word">
                  {word}{" "}
                </span>
              ))}
            </span>
          ))}
        </h2>
        {payload.stars > 0 ? (
          <>
            <p className="success-kicker">{redeem ? "Spent" : "You have earned"}</p>
            <div className="star-chip">
              <Star size={32} weight="fill" color="#f59e0b" />
              {redeem ? `−${payload.stars}` : payload.stars}
            </div>
          </>
        ) : null}
      </div>
    </button>
  );
}
