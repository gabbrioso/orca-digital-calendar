import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { HouseholdProvider } from "./data/store";
import { PrototypeNoticeProvider } from "./components/PrototypeNotice";
import { Microinteractions } from "./components/Microinteractions";
import { DragScroll } from "./components/DragScroll";
import { Toc } from "./screens/Toc";
import { WallHome } from "./screens/wall/Home";
import { WallIdle } from "./screens/wall/Idle";
import { WallTask } from "./screens/wall/Task";
import { WallRewards, WallRewardsAlex, WallRewardsRedeemed } from "./screens/wall/Rewards";
import { MobileHome } from "./screens/mobile/Home";
import { MobileTask } from "./screens/mobile/Task";
import { MobileRewards } from "./screens/mobile/Rewards";

export default function App() {
  return (
    <HouseholdProvider>
      <PrototypeNoticeProvider>
        <Microinteractions />
        <DragScroll />
        <BrowserRouter>
          <div className="app-root">
          <Routes>
            <Route path="/" element={<Toc />} />
            <Route path="/wall/home" element={<WallHome />} />
            <Route path="/wall/home/idle" element={<WallIdle />} />
            <Route path="/wall/home/idle-morning" element={<WallIdle />} />
            <Route path="/wall/home/idle-night" element={<WallIdle />} />
            <Route path="/wall/task" element={<WallTask />} />
            <Route path="/wall/rewards" element={<WallRewards />} />
            <Route path="/wall/rewards/alex" element={<WallRewardsAlex />} />
            <Route path="/wall/rewards/redeemed" element={<WallRewardsRedeemed />} />
            <Route path="/mobile/home" element={<MobileHome />} />
            <Route path="/mobile/task" element={<MobileTask />} />
            <Route path="/mobile/rewards" element={<MobileRewards />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </div>
        </BrowserRouter>
        <Analytics />
      </PrototypeNoticeProvider>
    </HouseholdProvider>
  );
}
