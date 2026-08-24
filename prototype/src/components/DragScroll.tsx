import { useEffect } from "react";
import { gsap } from "../lib/gsap";
import { reducedMotion } from "../lib/motion";

const SKIP = ".dialog-scrim, .sheet-scrim, .idle, .success";
const THRESHOLD = 8;

function canScrollX(el: HTMLElement) {
  const { overflowX } = getComputedStyle(el);
  if (overflowX !== "auto" && overflowX !== "scroll") return false;
  return el.scrollWidth > el.clientWidth + 2;
}

function findScroller(start: EventTarget | null): HTMLElement | null {
  let node: Element | null = start instanceof Element ? start : null;
  while (node instanceof HTMLElement) {
    if (node.matches(SKIP)) return null;
    if (canScrollX(node)) return node;
    node = node.parentElement;
  }
  return null;
}

function stageScale(el: HTMLElement) {
  const width = el.getBoundingClientRect().width;
  return width / Math.max(1, el.offsetWidth);
}

export function DragScroll() {
  useEffect(() => {
    let scroller: HTMLElement | null = null;
    let pointerId = -1;
    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let scale = 1;
    let dragging = false;
    let suppressClick = false;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      const next = findScroller(e.target);
      if (!next) return;
      gsap.killTweensOf(next);
      scroller = next;
      pointerId = e.pointerId;
      startX = lastX = e.clientX;
      startY = e.clientY;
      startScroll = next.scrollLeft;
      scale = stageScale(next);
      dragging = false;
      velocity = 0;
      lastT = e.timeStamp;
    };

    const onMove = (e: PointerEvent) => {
      if (!scroller || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!dragging) {
        if (Math.hypot(dx, dy) < THRESHOLD) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          scroller = null;
          pointerId = -1;
          return;
        }
        dragging = true;
        suppressClick = true;
        scroller.classList.add("is-dragging");
        scroller.setPointerCapture(e.pointerId);
      }
      e.preventDefault();
      const dt = Math.max(1, e.timeStamp - lastT);
      velocity = (e.clientX - lastX) / dt;
      lastX = e.clientX;
      lastT = e.timeStamp;
      const max = scroller.scrollWidth - scroller.clientWidth;
      scroller.scrollLeft = Math.max(0, Math.min(max, startScroll - dx / scale));
    };

    const onUp = (e: PointerEvent) => {
      if (!scroller || e.pointerId !== pointerId) return;
      const el = scroller;
      el.classList.remove("is-dragging");
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (dragging && !reducedMotion()) {
        const max = el.scrollWidth - el.clientWidth;
        const thrown = el.scrollLeft - (velocity * 280) / scale;
        gsap.to(el, {
          scrollLeft: Math.max(0, Math.min(max, thrown)),
          duration: 0.55,
          ease: "mdDecel",
          overwrite: true,
        });
      }
      scroller = null;
      pointerId = -1;
      dragging = false;
      window.setTimeout(() => {
        suppressClick = false;
      }, 0);
    };

    const onClick = (e: MouseEvent) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    };

    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointermove", onMove, { capture: true });
    document.addEventListener("pointerup", onUp, { capture: true });
    document.addEventListener("pointercancel", onUp, { capture: true });
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointermove", onMove, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("pointercancel", onUp, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
