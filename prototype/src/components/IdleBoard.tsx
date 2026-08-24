import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Pressable } from "./Pressable";
import { gsap, useGSAP } from "../lib/gsap";
import { reducedMotion } from "../lib/motion";
import type { IdleKind } from "../data/types";
import { ART } from "../data/media";

const STARS = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 17 + 8) % 94}%`,
  top: `${(i * 23 + 6) % 88}%`,
  size: 3 + (i % 5) * 2,
  delay: (i % 9) * 0.18,
}));

const CLOUDS = [
  { left: "8%", top: "18%", w: 280, h: 86 },
  { left: "38%", top: "8%", w: 220, h: 70 },
  { left: "62%", top: "22%", w: 320, h: 96 },
  { left: "18%", top: "42%", w: 180, h: 58 },
  { left: "72%", top: "48%", w: 240, h: 74 },
];

export function IdleBoard({
  kind,
  standalone = false,
  onDismiss,
}: {
  kind: IdleKind;
  standalone?: boolean;
  onDismiss?: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const nav = useNavigate();
  const night = kind === "night";
  const note = kind === "morning-note" || kind === "night";
  const time = night ? "6:30" : kind === "morning-note" ? "8:30" : "8:00";
  const meridian = night ? "PM" : "AM";

  useGSAP(
    () => {
      if (!root.current) return;
      if (note) gsap.set(".note-card", { x: 0, xPercent: 0 });
      if (reducedMotion()) {
        gsap.set(".idle-date, .idle-time, .idle-clock, .idle-meridian, .note-card, .idle-cloud, .idle-star, .sun-idle, .idle-moon, .idle-shuttle", {
          autoAlpha: 1,
          y: 0,
          scale: 1,
        });
        if (note) gsap.set(".note-card", { x: 0, xPercent: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "mdDecel" } });
      tl.fromTo(".idle-sky", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0)
        .fromTo(
          ".sun-idle, .idle-moon",
          { scale: 0.72, autoAlpha: 0 },
          { scale: 1, autoAlpha: night ? 0.92 : 1, duration: 0.9, ease: "back.out(1.4)" },
          0.04,
        )
        .fromTo(
          ".idle-ray",
          { rotation: -18, autoAlpha: 0, scale: 0.86 },
          { rotation: 0, autoAlpha: 0.55, scale: 1, duration: 1.1 },
          0.08,
        )
        .fromTo(
          ".idle-cloud",
          { x: -48, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, stagger: 0.06, duration: 0.7 },
          0.12,
        )
        .fromTo(
          ".idle-star",
          { scale: 0, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, stagger: { each: 0.012, from: "random" }, duration: 0.45, ease: "back.out(3)" },
          0.1,
        )
        .fromTo(
          ".idle-date",
          { autoAlpha: 0, y: -24, rotateX: -28 },
          { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.62 },
          0.16,
        )
        .fromTo(
          ".idle-clock, .idle-meridian",
          { y: 46, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.55, ease: "back.out(1.6)" },
          0.22,
        );

      if (note) {
        tl.fromTo(
          ".note-card",
          { autoAlpha: 0, y: -36, scale: 0.92 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.62, ease: "back.out(1.5)" },
          0.28,
        );
        gsap.to(".note-card", {
          y: 10,
          duration: 2.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 0.9,
        });
      }

      gsap.to(".sun-idle", {
        scale: night ? 1 : 1.06,
        duration: night ? 5.4 : 3.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(".idle-ray", {
        rotation: "+=360",
        duration: 48,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".idle-cloud", {
        x: (i) => (i % 2 === 0 ? 46 : -38),
        duration: (i) => 14 + i * 2.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(".idle-star", {
        autoAlpha: 0.25,
        scale: 0.7,
        duration: 1.4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.08, from: "random" },
      });
      gsap.to(".idle-glow", {
        scale: 1.12,
        autoAlpha: 0.55,
        duration: 2.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      if (night) {
        tl.fromTo(
          ".idle-shuttle",
          { x: -120, y: 90, autoAlpha: 0, rotation: -8 },
          { x: 0, y: 0, autoAlpha: 1, rotation: 0, duration: 1.35, ease: "mdDecel" },
          0.06,
        );
        gsap.to(".idle-shuttle", {
          y: -18,
          x: 10,
          duration: 5.2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 1.4,
        });
      }

      const shoot = root.current.querySelector(".idle-shoot");
      if (night && shoot) {
        const streak = () => {
          gsap.fromTo(
            shoot,
            { x: -80, y: 40, autoAlpha: 0, scaleX: 0.4 },
            {
              x: 980,
              y: 280,
              autoAlpha: 1,
              scaleX: 1,
              duration: 1.15,
              ease: "mdAccel",
              onComplete: () => {
                gsap.to(shoot, { autoAlpha: 0, duration: 0.2 });
              },
            },
          );
        };
        streak();
        const id = window.setInterval(streak, 5200);
        return () => window.clearInterval(id);
      }
    },
    { scope: root, dependencies: [kind] },
  );

  const handleSurface = () => {
    if (!standalone) {
      onDismiss?.();
      return;
    }
    if (note) nav("/wall/home");
    else if (kind === "morning") nav("/wall/home/idle-morning");
    else nav("/wall/home");
  };

  return (
    <div
      className={`idle${night ? " is-night" : ""}`}
      ref={root}
      onClick={handleSurface}
    >
      <div className="idle-sky" aria-hidden="true" />
      <div className="idle-glow" aria-hidden="true" />
      {night ? (
        <>
          <img className="idle-shuttle" src={ART.shuttleNight} alt="" />
          {STARS.map((star, i) => (
            <span
              key={i}
              className="idle-star"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
              }}
            />
          ))}
          <span className="idle-shoot" />
        </>
      ) : (
        <>
          <div className="idle-ray" />
          <div className="sun-idle" />
          {CLOUDS.map((cloud, i) => (
            <span
              key={i}
              className="idle-cloud"
              style={{
                left: cloud.left,
                top: cloud.top,
                width: cloud.w,
                height: cloud.h,
              }}
            />
          ))}
        </>
      )}

      <div className="idle-date">
        <div className="idle-dow">Tuesday</div>
        <div className="idle-cal">
          <div className="idle-day">17</div>
          <div className="idle-month">July</div>
        </div>
      </div>

      {note ? (
        <div
          className={`note-card${night ? " is-night" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onDismiss?.();
            nav("/wall/task");
          }}
        >
          <strong>{night ? "Family Dinner at Grandparents" : "Dad Morning Meetings"}</strong>
          <p>{night ? "7 – 11PM" : "8:30 – 9AM"}</p>
        </div>
      ) : null}

      <div className="idle-time" aria-label={`${time} ${meridian}`}>
        <span className="idle-clock">{time}</span>
        <img
          className="idle-meridian"
          src={night ? ART.idlePm : ART.idleAm}
          alt={meridian}
        />
      </div>

      {standalone ? (
        <div className="idle-modes" onClick={(e) => e.stopPropagation()}>
          <Pressable className={`pill ${!night ? "btn-ghost" : "btn-solid"}`} onClick={() => nav("/wall/home/idle")}>
            Morning
          </Pressable>
          <Pressable className={`pill ${night ? "btn-ghost" : "btn-solid"}`} onClick={() => nav("/wall/home/idle-night")}>
            Night
          </Pressable>
        </div>
      ) : (
        <p className="idle-hint">Tap anywhere to wake the board</p>
      )}
    </div>
  );
}
