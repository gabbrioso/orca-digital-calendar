import dad from "../assets/avatars/dad.png";
import mom from "../assets/avatars/mom.png";
import alex from "../assets/avatars/alex.png";
import tim from "../assets/avatars/tim.png";
import type { MemberId } from "./types";

export const AVATARS: Record<Exclude<MemberId, "unassigned">, string> = {
  dad,
  mom,
  alex,
  tim,
};
