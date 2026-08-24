import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { House, Star, Wrench } from "@phosphor-icons/react";
import { gsap, useGSAP } from "../lib/gsap";
import { Pressable } from "../components/Pressable";
import type { Device, Product } from "../data/types";
import { reducedMotion } from "../lib/motion";
import wallShot from "../assets/toc/wall-home.png";
import mobileShot from "../assets/toc/mobile-home.png";

export function Toc() {
  const nav = useNavigate();
  const root = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<Device | null>(null);

  useGSAP(
    () => {
      const items = root.current?.querySelectorAll("[data-enter]");
      if (!items?.length) return;
      if (reducedMotion()) {
        gsap.set(items, { y: 0, autoAlpha: 1 });
        return;
      }
      gsap.fromTo(
        items,
        { y: 8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.05, duration: 0.45, ease: "mdDecel", overwrite: "auto" },
      );
    },
    { scope: root },
  );

  const go = (product: Product) => {
    if (!device) return;
    nav(`/${device}/${product}`);
  };

  return (
    <div className="toc" ref={root}>
      <div className="toc-device">
      <header className="toc-head" data-enter>
        <h1>Select a Device</h1>
        <p className="toc-lede">
          The wall board is the household’s shared living surface, and the phone is where parents
          approve and author. Choose a device to explore first, then pick a screen below to click
          through the prototype the way a family would actually use it.
        </p>
      </header>

      <div className="toc-grid">
        <div
          data-enter
          role="button"
          tabIndex={0}
          className={`toc-card${device === "wall" ? " is-on" : ""}`}
          onClick={() => setDevice("wall")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setDevice("wall");
          }}
        >
          <div className="toc-shot">
            <img src={wallShot} alt="Wall Device home" />
          </div>
          <strong>Wall Device</strong>
        </div>
        <div
          data-enter
          role="button"
          tabIndex={0}
          className={`toc-card${device === "mobile" ? " is-on" : ""}`}
          onClick={() => setDevice("mobile")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setDevice("mobile");
          }}
        >
          <div className="toc-shot is-phone">
            <img src={mobileShot} alt="Mobile App home" />
          </div>
          <strong>Mobile App</strong>
        </div>
      </div>
      </div>

      <div className="toc-pages" data-enter>
        <h2 className="toc-then">Then Select a Screen</h2>
        <p className="toc-lede">
          Home, Tasks, and Rewards are the three product surfaces in this clickable prototype. Open
          Home for the morning board and idle states, Tasks for claiming and finishing chores, or
          Rewards for stars, goals, and redemption across the household.
        </p>
        <div className="toc-page-row">
          <Pressable className="toc-page" disabled={!device} onClick={() => go("home")}>
            <House size={22} weight="fill" />
            Home
          </Pressable>
          <Pressable className="toc-page" disabled={!device} onClick={() => go("task")}>
            <Wrench size={22} weight="fill" />
            Task
          </Pressable>
          <Pressable className="toc-page" disabled={!device} onClick={() => go("rewards")}>
            <Star size={22} weight="fill" />
            Rewards
          </Pressable>
        </div>
      </div>
    </div>
  );
}
