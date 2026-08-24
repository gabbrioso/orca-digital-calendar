import { gsap } from "./gsap";

export function reducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function enterPage(root: HTMLElement) {
  const items = root.querySelectorAll("[data-enter]");
  if (!items.length) return;
  if (reducedMotion()) {
    gsap.set(items, { autoAlpha: 1, y: 0 });
    return;
  }
  gsap.fromTo(
    items,
    { autoAlpha: 0, y: 8 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.45,
      stagger: 0.04,
      ease: "mdDecel",
      overwrite: "auto",
    },
  );
}

export function spawnBurst(layer: HTMLElement, colors: string[], count = 56) {
  if (reducedMotion()) return;
  const bits = Array.from({ length: count }, (_, i) => {
    const bit = document.createElement("span");
    const star = i % 5 === 0;
    bit.className = star ? "confetti-bit is-star" : "confetti-bit";
    bit.style.background = colors[Math.floor(Math.random() * colors.length)];
    layer.appendChild(bit);
    return bit;
  });
  gsap.set(bits, {
    x: 0,
    y: 0,
    rotation: () => gsap.utils.random(-40, 40),
    scale: () => gsap.utils.random(0.45, 1.35),
  });
  gsap.to(bits, {
    x: () => gsap.utils.random(-560, 560),
    y: () => gsap.utils.random(-360, 560),
    rotation: () => gsap.utils.random(-420, 420),
    autoAlpha: 0,
    duration: () => gsap.utils.random(0.85, 1.55),
    ease: "mdDecel",
    stagger: { each: 0.005, from: "center" },
    onComplete: () => bits.forEach((b) => b.remove()),
  });
}

export function countTo(el: HTMLElement, end: number, duration = 0.45) {
  const state = { n: Number(el.textContent) || 0 };
  gsap.to(state, {
    n: end,
    duration: reducedMotion() ? 0 : duration,
    ease: "mdDecel",
    onUpdate: () => {
      el.textContent = String(Math.round(state.n));
    },
  });
}
