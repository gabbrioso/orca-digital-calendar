import { useEffect } from "react";
import { gsap } from "../lib/gsap";
import { reducedMotion } from "../lib/motion";

const HIT = "button, a[href], [role='button']";
const SKIP = ".dialog-scrim, .sheet-scrim, .idle, .success, .is-dragging";

function resolve(node: EventTarget | null): HTMLElement | null {
  if (!(node instanceof Element)) return null;
  const hit = node.closest(HIT);
  if (!(hit instanceof HTMLElement)) return null;
  if (hit.closest(SKIP)) return null;
  if ((hit as HTMLButtonElement).disabled) return null;
  if (hit.getAttribute("aria-disabled") === "true") return null;
  return hit;
}

function lift(el: HTMLElement) {
  gsap.to(el, {
    scale: 1.045,
    y: -3,
    duration: 0.38,
    ease: "mdDecel",
    overwrite: "auto",
    transformOrigin: "50% 50%",
    force3D: true,
  });
}

function sink(el: HTMLElement) {
  gsap.to(el, {
    scale: 0.96,
    y: 1,
    duration: 0.14,
    ease: "mdEmphasized",
    overwrite: "auto",
    transformOrigin: "50% 50%",
    force3D: true,
  });
}

function settle(el: HTMLElement) {
  gsap.to(el, {
    scale: 1,
    y: 0,
    duration: 0.4,
    ease: "mdDecel",
    overwrite: "auto",
    transformOrigin: "50% 50%",
  });
}

export function Microinteractions() {
  useEffect(() => {
    if (reducedMotion()) return;

    let hoverEl: HTMLElement | null = null;
    let pressEl: HTMLElement | null = null;

    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = resolve(e.target);
      if (!el || el === hoverEl) return;
      if (hoverEl && hoverEl !== pressEl) settle(hoverEl);
      hoverEl = el;
      if (pressEl !== el) lift(el);
    };

    const onOut = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!hoverEl) return;
      const next = e.relatedTarget instanceof Node ? e.relatedTarget : null;
      if (next && hoverEl.contains(next)) return;
      if (hoverEl !== pressEl) settle(hoverEl);
      hoverEl = null;
    };

    const onDown = (e: PointerEvent) => {
      const el = resolve(e.target);
      if (!el) return;
      pressEl = el;
      sink(el);
    };

    const onUp = () => {
      if (!pressEl) return;
      const el = pressEl;
      pressEl = null;
      if (hoverEl === el) lift(el);
      else settle(el);
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointercancel", onUp);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return null;
}
