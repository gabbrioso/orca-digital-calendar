import { useLocation } from "react-router-dom";
import { DeviceFrame } from "../../components/DeviceFrame";
import { IdleBoard } from "../../components/IdleBoard";
import type { IdleKind } from "../../data/types";

function kindFromPath(pathname: string): IdleKind {
  if (pathname.endsWith("idle-night")) return "night";
  if (pathname.endsWith("idle-morning")) return "morning-note";
  return "morning";
}

export function WallIdle() {
  const { pathname } = useLocation();
  return (
    <DeviceFrame kind="wall">
      <IdleBoard kind={kindFromPath(pathname)} standalone />
    </DeviceFrame>
  );
}
