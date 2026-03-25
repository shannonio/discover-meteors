import { useEffect } from "react";
import rawData from "./data/meteorites.json";
import { useStore } from "./store/useStore";
import { normalize } from "./utils/normalize";
import TopBar from "./components/TopBar";
import TimeControls from "./components/TimeControls";
import Insights from "./components/Insights";
import LargestMeteorites from "./components/LargestMeteorites";
import MapView from "./components/MapView";
import DiscoveryTabs from "./components/DiscoveryTabs";
import ExplorerTabs from "./components/ExplorerTabs";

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
    <div className="app-shell fixed-app-shell">
      <TopBar />

      <div className="viewport-layout">
        <aside className="left-rail scroll-rail">
          <TimeControls />
          <Insights />
          <LargestMeteorites />
        </aside>

        <main className="center-stage">
          <MapView />
        </main>

        <aside className="right-rail">
          <DiscoveryTabs />
          <ExplorerTabs />
        </aside>
      </div>
    </div>
  );
}
