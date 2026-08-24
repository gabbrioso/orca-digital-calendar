import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { reducedMotion } from "../lib/motion";

export function Overlay({
  variant,
  children,
  onClose,
  global = false,
}: {
  variant: "dialog" | "sheet";
  children: ReactNode;
  onClose?: () => void;
  global?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      const panel = root.current.querySelector("[data-panel]");
      if (reducedMotion()) {
        gsap.set(root.current, { autoAlpha: 1 });
        gsap.set(panel, { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }
      gsap.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: "mdAccel" });
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: variant === "sheet" ? 56 : 18, scale: variant === "sheet" ? 1 : 0.92 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "mdDecel" },
      );
    },
    { scope: root, dependencies: [variant] },
  );

  return (
    <div
      className={`${variant === "sheet" ? "sheet-scrim" : "dialog-scrim"}${global ? " is-global" : ""}`}
      ref={root}
      onClick={onClose}
    >
      <div
        data-panel
        className={variant === "sheet" ? "sheet" : "dialog"}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
