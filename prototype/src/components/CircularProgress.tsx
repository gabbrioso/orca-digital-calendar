import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { reducedMotion } from "../lib/motion";

const TAU = Math.PI * 2;
const START = -Math.PI / 2;

function polar(cx: number, cy: number, r: number, a: number) {
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
}

function wavyArc(
  cx: number,
  cy: number,
  r: number,
  a0: number,
  sweep: number,
  amp: number,
  waves: number,
  phase: number,
) {
  if (sweep <= 0.001) return "";
  const steps = Math.max(48, Math.ceil(Math.abs(sweep) * r * 2.2));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = a0 + sweep * t;
    const envelope = Math.sin(t * Math.PI);
    const wobble = amp * envelope * Math.sin(t * waves * TAU + phase);
    const [x, y] = polar(cx, cy, r + wobble, a);
    d += i === 0 ? `M ${x.toFixed(3)} ${y.toFixed(3)}` : ` L ${x.toFixed(3)} ${y.toFixed(3)}`;
  }
  return d;
}

function smoothArc(cx: number, cy: number, r: number, a0: number, sweep: number) {
  if (sweep <= 0.001) return "";
  const a1 = a0 + sweep;
  const large = sweep > Math.PI ? 1 : 0;
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  return `M ${x0.toFixed(3)} ${y0.toFixed(3)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(3)} ${y1.toFixed(3)}`;
}

export function CircularProgress({
  value,
  size = 80,
  trackColor = "rgba(255,255,255,0.28)",
  activeColor = "#ffffff",
  children,
  className,
}: {
  value: number;
  size?: number;
  trackColor?: string;
  activeColor?: string;
  children?: ReactNode;
  className?: string;
}) {
  const activeRef = useRef<SVGPathElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const stopRef = useRef<SVGCircleElement>(null);
  const stroke = Math.max(3.5, (size * 4) / 48);
  const pad = stroke * 1.35;
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - pad * 2) / 2;
  const gap = Math.max(0.18, (stroke * 1.15) / r);
  const target = Math.min(1, Math.max(0, value));
  const waves = Math.max(5, Math.round((size / 80) * 8));
  const amp = stroke * 0.62;

  useGSAP(
    () => {
      const active = activeRef.current;
      const track = trackRef.current;
      const stop = stopRef.current;
      if (!active || !track || !stop) return;

      const draw = (p: number, phase: number) => {
        const usable = TAU - gap;
        const activeSweep = usable * p;
        const trackStart = START + activeSweep + gap;
        const trackSweep = usable * (1 - p);
        active.setAttribute("d", wavyArc(cx, cy, r, START, activeSweep, amp, waves * p + 3, phase));
        track.setAttribute("d", smoothArc(cx, cy, r, trackStart, trackSweep));
        const end = START + activeSweep;
        const [sx, sy] = polar(cx, cy, r, end);
        stop.setAttribute("cx", String(sx));
        stop.setAttribute("cy", String(sy));
        stop.setAttribute("opacity", p > 0.02 ? "1" : "0");
      };

      const state = { p: 0, phase: 0 };
      if (reducedMotion()) {
        draw(target, 0);
        return;
      }
      const intro = gsap.to(state, {
        p: target,
        duration: 0.7,
        ease: "mdDecel",
        onUpdate: () => draw(state.p, state.phase),
      });
      const wave = gsap.to(state, {
        phase: TAU,
        duration: 1.35,
        repeat: -1,
        ease: "none",
        onUpdate: () => draw(state.p, state.phase),
      });
      return () => {
        intro.kill();
        wave.kill();
      };
    },
    { dependencies: [target, size, activeColor, trackColor] },
  );

  return (
    <div
      className={`m3-progress${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={1}
      aria-valuenow={Number(target.toFixed(2))}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <path
          ref={trackRef}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        <path
          ref={activeRef}
          fill="none"
          stroke={activeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle ref={stopRef} r={stroke * 0.72} fill={activeColor} opacity="0" />
      </svg>
      {children ? <div className="m3-progress-slot">{children}</div> : null}
    </div>
  );
}

export function MemberProgress({
  src,
  name,
  progress,
  size = 80,
  avatar = 54,
  trackColor,
  activeColor,
}: {
  src: string;
  name: string;
  progress: number;
  size?: number;
  avatar?: number;
  trackColor?: string;
  activeColor?: string;
}) {
  return (
    <CircularProgress
      value={progress}
      size={size}
      trackColor={trackColor}
      activeColor={activeColor}
    >
      <img className="avatar" src={src} alt={name} style={{ width: avatar, height: avatar }} />
    </CircularProgress>
  );
}
