type Glyph = "sunrise" | "sun" | "moon" | "list-check";

const STROKE = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

/** MynaUI 24px / 1.5 stroke glyphs used by the Figma period filters. */
export function PeriodGlyph({ name }: { name: Glyph }) {
  if (name === "sunrise") {
    return (
      <svg {...STROKE}>
        <path d="M3 21h18" />
        <path d="M12 21a6 6 0 0 0 6-6H6a6 6 0 0 0 6 6Z" />
        <path d="M12 9V3.5" />
        <path d="m8.2 10.2-2.1-2.1" />
        <path d="m15.8 10.2 2.1-2.1" />
        <path d="M4.5 14.5H3" />
        <path d="M21 14.5h-1.5" />
        <path d="M12 3.5 10.7 2.1" />
        <path d="M12 3.5 13.3 2.1" />
      </svg>
    );
  }
  if (name === "sun") {
    return (
      <svg {...STROKE}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3.5v1.75" />
        <path d="M12 18.75V20.5" />
        <path d="M3.5 12h1.75" />
        <path d="M18.75 12H20.5" />
        <path d="m6.05 6.05 1.24 1.24" />
        <path d="m16.71 16.71 1.24 1.24" />
        <path d="m6.05 17.95 1.24-1.24" />
        <path d="m16.71 7.29 1.24-1.24" />
      </svg>
    );
  }
  if (name === "moon") {
    return (
      <svg {...STROKE}>
        <path d="M17.5 15.2A7 7 0 0 1 9.3 5.15 7.2 7.2 0 1 0 18.85 16.5a6.2 6.2 0 0 1-1.35-1.3Z" />
      </svg>
    );
  }
  return (
    <svg {...STROKE}>
      <path d="m4 7 1.6 1.6L8.8 5.4" />
      <path d="M11.5 7.2h8.2" />
      <path d="m4 12 1.6 1.6L8.8 10.4" />
      <path d="M11.5 12.2h8.2" />
      <path d="m4 17 1.6 1.6L8.8 15.4" />
      <path d="M11.5 17.2h8.2" />
    </svg>
  );
}
