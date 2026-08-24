import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(useGSAP, Flip, CustomEase);

CustomEase.create("mdDecel", "0.05, 0.7, 0.1, 1");
CustomEase.create("mdAccel", "0.3, 0, 0.8, 0.15");
CustomEase.create("mdEmphasized", "0.2, 0, 0, 1");

gsap.defaults({
  duration: 0.45,
  ease: "mdDecel",
});

export { gsap, useGSAP, Flip };
