import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/work-sans";
import "./styles/tokens.css";
import "./styles/app.css";
import { gsap } from "./lib/gsap";
import App from "./App.tsx";

const probe = { x: 0 };
gsap.to(probe, { x: 1, duration: 0 });
if (probe.x !== 1) {
  throw new Error("GSAP failed to tween. Prototype will not start.");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
