import home from "../assets/icons/home.png";
import calendar from "../assets/icons/calendar.png";
import wrench from "../assets/icons/wrench.png";
import heartHome from "../assets/icons/heart-home.png";
import star from "../assets/icons/star.png";
import grabWalk from "../assets/illustrations/walle.png";
import grabTrash from "../assets/illustrations/trolley.png";
import grabParcel from "../assets/illustrations/delivery.png";
import goalWell from "../assets/illustrations/goal-shuttle.png";
import walle from "../assets/illustrations/walle.png";
import cart from "../assets/illustrations/trolley.png";
import robot from "../assets/illustrations/robot.png";
import crab from "../assets/illustrations/grab-crab.svg";
import grabStar from "../assets/illustrations/grab-star.svg";
import cone from "../assets/illustrations/cone.png";
import popcorn from "../assets/illustrations/popcorn.png";
import tree from "../assets/illustrations/tree.png";
import hat from "../assets/illustrations/hat.png";
import dices from "../assets/illustrations/dices.png";
import donut from "../assets/illustrations/donut.png";
import shuttleNight from "../assets/illustrations/shuttle-night.png";
import sun from "../assets/illustrations/sun.svg";
import idleAm from "../assets/idle/am.svg";
import idlePm from "../assets/idle/pm.svg";
import wifi from "../assets/status/wifi.svg";
import signal from "../assets/status/signal.svg";
import batteryOutline from "../assets/status/battery-outline.svg";
import batteryEnd from "../assets/status/battery-end.svg";
import batteryFill from "../assets/status/battery-fill.svg";

export const ICONS = {
  home,
  calendar,
  task: wrench,
  family: heartHome,
  rewards: star,
} as const;

export const ART = {
  grabWalk,
  grabTrash,
  grabParcel,
  goalWell,
  walle,
  cart,
  robot,
  crab,
  grabStar,
  cone,
  popcorn,
  tree,
  hat,
  dices,
  donut,
  shuttleNight,
  sun,
  idleAm,
  idlePm,
};

export const REWARD_ART: Record<string, string> = {
  ice: cone,
  movie: popcorn,
  story: tree,
  skip: hat,
  lego: dices,
  donut,
};

export const STATUS = {
  wifi,
  signal,
  batteryOutline,
  batteryEnd,
  batteryFill,
};
