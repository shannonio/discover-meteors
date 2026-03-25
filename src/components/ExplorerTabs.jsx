import { useState } from "react";
import ExplorerMissions from "./ExplorerMissions";
import ChallengeCard from "./ChallengeCard";

const TABS = ["missions", "challenge"];

export default function ExplorerTabs() {
  const [activeTab, setActiveTab] = useState("missions");

  return (
    <div className="panel tab-panel compact-tab-panel">
      <div className="tab-row">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? "tab-button-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "missions" && "🚀 Missions"}
            {tab === "challenge" && "🎯 Challenge"}
          </button>
        ))}
      </div>

      <div className="tab-content compact-tab-content">
        {activeTab === "missions" && <ExplorerMissions />}
        {activeTab === "challenge" && <ChallengeCard />}
      </div>
    </div>
  );
}
