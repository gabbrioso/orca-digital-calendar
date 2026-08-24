import { useRef, type ReactNode } from "react";
import {
  CalendarBlank,
  CaretLeft,
  CaretRight,
  GearSix,
  Heart,
  House,
  List,
  Star,
  Wrench,
  WifiHigh,
  BatteryHigh,
} from "@phosphor-icons/react";
import { useGSAP } from "../lib/gsap";
import { enterPage } from "../lib/motion";
import { Pressable } from "./Pressable";
import type { Product } from "../data/types";
import { useNavigate } from "react-router-dom";
import { usePrototypeNotice } from "./PrototypeNotice";

const ITEMS: { id: Product | "calendar" | "family"; icon: typeof House; label: string }[] = [
  { id: "home", icon: House, label: "Home" },
  { id: "calendar", icon: CalendarBlank, label: "Calendar" },
  { id: "task", icon: Wrench, label: "Tasks" },
  { id: "family", icon: Heart, label: "Family" },
  { id: "rewards", icon: Star, label: "Rewards" },
];

function StatusCluster({ clock }: { clock: string }) {
  return (
    <div className="status-cluster">
      <p>Tues, July 17</p>
      <span className="status-dot" />
      <p>{clock}</p>
      <WifiHigh size={17} color="#111" weight="bold" />
      <BatteryHigh size={22} color="#111" weight="fill" />
    </div>
  );
}

export function WallBoardHeader({
  title,
  clock = "07:30AM",
  view = "day",
  onView,
}: {
  title: string;
  clock?: string;
  view?: "day" | "week" | "none";
  onView?: (next: "day" | "week") => void;
}) {
  const { unavailable } = usePrototypeNotice();
  return (
    <header className="wall-board-header">
      <p className="wall-board-title">{title}</p>
      <div className="wall-board-controls">
        <Pressable className="wall-date-btn" aria-label="Previous" onClick={unavailable}>
          <CaretLeft size={24} color="#111" />
        </Pressable>
        <Pressable className="wall-date-btn is-today" onClick={unavailable}>
          Today
        </Pressable>
        <Pressable className="wall-date-btn" aria-label="Next" onClick={unavailable}>
          <CaretRight size={24} color="#111" />
        </Pressable>
        {view === "none" ? null : (
          <div className="wall-view-toggle">
            <Pressable
              className={`wall-view-chip${view === "day" ? " is-on" : ""}`}
              onClick={() => onView?.("day")}
            >
              Day
            </Pressable>
            <Pressable
              className={`wall-view-chip${view === "week" ? " is-on" : ""}`}
              onClick={unavailable}
            >
              Week
            </Pressable>
          </div>
        )}
      </div>
      <StatusCluster clock={clock} />
    </header>
  );
}

export function WallFab({ onClick, label = "Actions" }: { onClick?: () => void; label?: string }) {
  const { unavailable } = usePrototypeNotice();
  return (
    <Pressable className="wall-fab" aria-label={label} onClick={onClick ?? unavailable}>
      <List size={24} color="white" />
    </Pressable>
  );
}

export function WallShell({
  product,
  children,
  clock = "07:30AM",
  bleed = false,
  preview = false,
  chrome = "status",
}: {
  product: Product;
  children: ReactNode;
  clock?: string;
  bleed?: boolean;
  preview?: boolean;
  chrome?: "status" | "board";
}) {
  const nav = useNavigate();
  const { unavailable } = usePrototypeNotice();
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (preview) return;
    if (root.current) enterPage(root.current);
  }, { scope: root, dependencies: [product, preview] });

  return (
    <div className={`wall-shell${preview ? " is-preview" : ""}`} ref={root}>
      <nav className="side-nav" aria-label="Wall">
        <div className="side-nav-main">
          {ITEMS.map((item) => {
            const on = item.id === product;
            const Icon = item.icon;
            return (
              <Pressable
                key={item.id}
                className={`nav-item${on ? " is-on" : ""}`}
                aria-label={item.label}
                aria-current={on ? "page" : undefined}
                onClick={() => {
                  if (preview) return;
                  if (item.id === "home") nav("/wall/home");
                  else if (item.id === "task" || item.id === "rewards") nav(`/wall/${item.id}`);
                  else unavailable();
                }}
              >
                <Icon size={24} color={on ? "#3b82f6" : "#111111"} weight={on ? "fill" : "bold"} />
                <span>{item.label}</span>
              </Pressable>
            );
          })}
        </div>
        <Pressable className="nav-item" aria-label="Settings" onClick={unavailable}>
          <GearSix size={24} color="#111111" />
          <span>Settings</span>
        </Pressable>
      </nav>
      {bleed || chrome === "board" ? null : (
        <header className="wall-status">
          <p>{clock}</p>
          <div className="status-glyphs" aria-hidden="true">
            <WifiHigh size={17} color="#111" weight="bold" />
            <BatteryHigh size={22} color="#111" weight="fill" />
          </div>
        </header>
      )}
      <div className={`wall-body${bleed ? " is-bleed" : ""}${chrome === "board" ? " is-board" : ""}`}>
        {children}
      </div>
    </div>
  );
}

export function PhoneShell({
  product,
  children,
  preview = false,
}: {
  product: Product;
  children: ReactNode;
  preview?: boolean;
}) {
  const nav = useNavigate();
  const { unavailable } = usePrototypeNotice();
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (preview) return;
    if (!root.current) return;
    const scroller = root.current.querySelector(".phone-scroll");
    if (scroller) scroller.scrollTop = 0;
    enterPage(root.current);
  }, { scope: root, dependencies: [product, preview] });

  return (
    <div className="phone-shell" ref={root}>
      <div className="phone-scroll">{children}</div>
      <nav className="bottom-nav" aria-label="Mobile">
        {ITEMS.map((item) => {
          const on = item.id === product;
          const Icon = item.icon;
          return (
            <Pressable
              key={item.id}
              className={on ? "is-on" : ""}
              type="button"
              onClick={() => {
                if (preview) return;
                if (item.id === "home") nav("/mobile/home");
                else if (item.id === "task" || item.id === "rewards") nav(`/mobile/${item.id}`);
                else unavailable();
              }}
            >
              <Icon size={24} color={on ? "#3b82f6" : "#111111"} weight={on ? "fill" : "bold"} />
              {item.label === "Tasks" ? "Task" : item.label}
            </Pressable>
          );
        })}
      </nav>
    </div>
  );
}
