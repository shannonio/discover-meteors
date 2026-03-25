import { useMemo, useState } from "react";
import { useStore } from "../store/useStore";
import { formatMass, getFunFacts } from "../utils/facts";
import ExplorerMissions from "./ExplorerMissions";
import ChallengeCard from "./ChallengeCard";

const TABS = ["fun", "history", "geography"];

export default function DiscoveryTabs() {
  const [activeTab, setActiveTab] = useState("fun");
  const selectedMeteorite = useStore((s) => s.selectedMeteorite);
  const clearSelection = useStore((s) => s.clearSelection);

  const facts = useMemo(() => {
    if (!selectedMeteorite) return [];
    console.log("Calculating fun facts for", selectedMeteorite);
    return getFunFacts(selectedMeteorite);
  }, [selectedMeteorite]);

  return (
    <div className="panel tab-panel">
      <div className="tab-row">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? "tab-button-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "fun" && "🧠 Fun Facts"}
            {tab === "history" && "📚 History"}
            {tab === "geography" && "🗺️ Geography"}
          </button>
        ))}
      </div>

      <div className="tab-panel-header">
        <div className="tab-meteor-title">
          <h2>
            {selectedMeteorite
              ? `☄️ ${selectedMeteorite.name}`
              : "☄️ Discovery Station"}
          </h2>

          {selectedMeteorite ? (
            <button className="small-button" onClick={clearSelection}>
              Close
            </button>
          ) : null}
        </div>

        {selectedMeteorite ? (
          <div className="story-grid">
            <div className="story-chip">📅 {selectedMeteorite.yearNum}</div>
            <div className="story-chip">
              ⚖️ {formatMass(selectedMeteorite.mass)}
            </div>
            <div className="story-chip">🧪 {selectedMeteorite.recclass}</div>
          </div>
        ) : null}
      </div>

      <div className="tab-content">
        {activeTab === "fun" && (
          <>
            {selectedMeteorite ? (
              <div className="tab-section">
                <div className="fun-facts">
                  <h3>Fun Facts</h3>
                  <ul>
                    {facts.map((fact, index) => (
                      <li key={index}>{fact}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="history-box">
                <h3>Fun Facts</h3>
                <p>Select a meteorite to reveal fun facts about it.</p>
              </div>
            )}
          </>
        )}

        {activeTab === "history" && (
          <>
            {selectedMeteorite ? (
              <div className="tab-section">
                <div className="history-box">
                  <h3>Space History</h3>
                  <p>
                    This meteorite became part of Earth’s recorded history in{" "}
                    <strong>{selectedMeteorite.yearNum}</strong>. Its class,
                    <strong> {selectedMeteorite.recclass}</strong>, helps
                    scientists compare it with other meteorites and understand
                    the early solar system.
                  </p>
                </div>

                <div className="history-box">
                  <h3>Why It Matters</h3>
                  <p>
                    Meteorites are like time capsules from space. By studying
                    them, scientists can learn about asteroids, planets, and
                    materials that formed billions of years ago.
                  </p>
                </div>
              </div>
            ) : (
              <div className="history-box">
                <h3>Space History</h3>
                <p>
                  Select a meteorite to learn about its place in space history.
                </p>
              </div>
            )}
          </>
        )}

        {activeTab === "geography" && (
          <>
            {selectedMeteorite ? (
              <div className="tab-section">
                <div className="history-box">
                  <h3>Where on Earth?</h3>
                  <p>
                    This meteorite is in{" "}
                    <strong>{selectedMeteorite.regionLabel}</strong>.
                  </p>
                  <p>
                    Hemisphere: <strong>{selectedMeteorite.hemisphere}</strong>
                  </p>
                  <p>
                    Coordinates:{" "}
                    <strong>
                      {selectedMeteorite.reclat.toFixed(2)},{" "}
                      {selectedMeteorite.reclong.toFixed(2)}
                    </strong>
                  </p>
                </div>

                <div className="history-box">
                  <h3>Geography Clue</h3>
                  <p>
                    Meteorites land all over the world, which makes them a fun
                    way to learn both Earth geography and space science at the
                    same time.
                  </p>
                </div>
              </div>
            ) : (
              <div className="history-box">
                <h3>Geography</h3>
                <p>Select a meteorite to see where it landed on Earth.</p>
              </div>
            )}
          </>
        )}

        {activeTab === "missions" && <ExplorerMissions />}

        {activeTab === "challenge" && <ChallengeCard />}
      </div>
    </div>
  );
}
