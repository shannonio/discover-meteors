import { useEffect } from "react";
import rawData from "./data/meteorites.json";
import { useStore } from "./store/useStore";
import { normalize } from "./utils/normalize";
import TopBar from "./components/TopBar";
import TimeControls from "./components/TimeControls";
import Insights from "./components/Insights";
import LargestMeteorites from "./components/LargestMeteorites";
import ChallengeCard from "./components/ChallengeCard";
import DiscoveryPanel from "./components/DiscoveryPanel";
import ExplorerMissions from "./components/ExplorerMissions";
import MapView from "./components/MapView";

export default function App() {
  const setMeteorites = useStore((s) => s.setMeteorites);
  const loading = useStore((s) => s.loading);

  useEffect(() => {
    const normalized = normalize(rawData);
    setMeteorites(normalized);
  }, [setMeteorites]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-card">
          <div className="loading-emoji">☄️</div>
          <h1>Loading Meteorite Adventure Explorer...</h1>
          <p>Preparing your space rocks and world map.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <TopBar />

      <div className="app-content">
        <aside className="sidebar">
          <TimeControls />
          <Insights />
          <ExplorerMissions />
          <LargestMeteorites />
          <ChallengeCard />
        </aside>

        <main className="main-stage">
          <MapView />
        </main>

        <aside className="detail-rail">
          <DiscoveryPanel />
        </aside>
      </div>
    </div>
  );
}
