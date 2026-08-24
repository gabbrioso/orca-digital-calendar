import { useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useGSAP } from "../lib/gsap";
import { gsap } from "../lib/gsap";
import { reducedMotion } from "../lib/motion";
import { useIdleTimeout } from "../hooks/useIdleTimeout";
import { useHousehold } from "../data/store";
import { SuccessOverlay } from "./SuccessOverlay";
import { IdleBoard } from "./IdleBoard";

const IDLE_LINKS = [
  { to: "/wall/home/idle", label: "Idle morning" },
  { to: "/wall/home/idle-morning", label: "Idle note" },
  { to: "/wall/home/idle-night", label: "Idle night" },
] as const;

export function DeviceFrame({
  kind,
  children,
}: {
  kind: "wall" | "mobile";
  children: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const { state, dispatch } = useHousehold();
  const [screensaver, setScreensaver] = useState(false);
  const w = kind === "wall" ? 1920 : 393;
  const h = kind === "wall" ? 1080 : 852;
  const onIdleRoute = pathname.includes("/idle");
  const idleEnabled = kind === "wall" && !onIdleRoute && !screensaver && !state.success;

  useIdleTimeout(60_000, idleEnabled, () => setScreensaver(true));

  useGSAP(
    () => {
      const fit = () => {
        if (!wrap.current || !slot.current || !stage.current) return;
        const rect = wrap.current.getBoundingClientRect();
        const margin = 64;
        const shadow = kind === "mobile" ? 64 : 32;
        const s = Math.min(
          Math.max(0.12, (rect.width - margin * 2 - shadow) / w),
          Math.max(0.12, (rect.height - margin * 2 - shadow) / h),
        );
        slot.current.style.width = `${w * s}px`;
        slot.current.style.height = `${h * s}px`;
        gsap.set(stage.current, { scale: s, transformOrigin: "0 0" });
      };
      fit();
      window.addEventListener("resize", fit);
      return () => window.removeEventListener("resize", fit);
    },
    { scope: wrap, dependencies: [kind, w, h] },
  );

  return (
    <div className="stage-wrap" ref={wrap}>
      <div className="stage-toolbar">
        <Link className="ghost-btn" to="/">
          Contents
        </Link>
        {IDLE_LINKS.map((link) => (
          <Link
            key={link.to}
            className={`ghost-btn${pathname === link.to ? " is-on" : ""}`}
            to={link.to}
            onClick={() => setScreensaver(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className={`stage-slot is-${kind}`} ref={slot}>
        <div className={kind === "wall" ? "wall-stage" : "phone-stage"} ref={stage}>
          {children}
          {state.success ? (
            <SuccessOverlay payload={state.success} onClose={() => dispatch({ type: "SET_SUCCESS", success: null })} />
          ) : null}
          {kind === "wall" && screensaver && !onIdleRoute && !state.success ? (
            <div className="idle-overlay">
              <IdleBoard kind="morning" onDismiss={() => setScreensaver(false)} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (!message || !ref.current) return;
      const tl = gsap.timeline({
        onComplete: onDone,
      });
      tl.fromTo(
        ref.current,
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: reducedMotion() ? 0 : 0.35, ease: "mdDecel" },
      ).to(ref.current, { autoAlpha: 0, y: 12, duration: 0.3, delay: 1.4 });
    },
    { dependencies: [message] },
  );
  if (!message) return null;
  return (
    <div className="toast" ref={ref} role="status">
      {message}
    </div>
  );
}

export function Progress({ value, max, color }: { value: number; max: number; color: string }) {
  const bar = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      if (!bar.current) return;
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        { scaleX: Math.min(1, value / max), duration: reducedMotion() ? 0 : 0.45, ease: "mdDecel" },
      );
    },
    { dependencies: [value, max] },
  );
  return (
    <div className="progress">
      <span ref={bar} style={{ background: color, transform: "scaleX(0)" }} />
    </div>
  );
}
