import { useStore } from "../store/useStore";
import { formatMass, getFunFacts } from "../utils/facts";
/// REMOVE ME

export default function DiscoveryPanel() {
  const selectedMeteorite = useStore((s) => s.selectedMeteorite);
  const clearSelection = useStore((s) => s.clearSelection);

  if (!selectedMeteorite) {
    return (
      <div className="panel discovery-panel empty-discovery">
        <h2>☄️ Discovery Card</h2>
        <p>Click a meteorite on the map to discover its story.</p>
      </div>
    );
  }

  const facts = getFunFacts(selectedMeteorite);

  return (
    <div className="panel discovery-panel">
      <div className="discovery-header">
        <div>
          <h2>☄️ {selectedMeteorite.name}</h2>
          <p className="muted-text">{selectedMeteorite.recclass}</p>
          <p className="muted-text">
            Space explorer report: this rock traveled through space before
            reaching Earth.
          </p>
        </div>

        <button className="small-button" onClick={clearSelection}>
          Close
        </button>
      </div>

      <div className="story-grid">
        <div className="story-chip">📅 {selectedMeteorite.yearNum}</div>
        <div className="story-chip">
          ⚖️ {formatMass(selectedMeteorite.mass)}
        </div>
        <div className="story-chip">📍 {selectedMeteorite.regionLabel}</div>
        <div className="story-chip">🌎 {selectedMeteorite.hemisphere}</div>
        <div className="story-chip">🪨 {selectedMeteorite.fall}</div>
      </div>

      <div className="fun-facts">
        <h3>🧠 Fun Facts</h3>
        <ul>
          {facts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      </div>

      <div className="history-box">
        <h3>📚 Space History</h3>
        <p>
          This meteorite was recorded on Earth in {selectedMeteorite.yearNum}.
          It belongs to the <strong>{selectedMeteorite.recclass}</strong> group,
          which helps scientists learn what ancient space rocks are made of and
          how our solar system formed.
        </p>
      </div>

      <div className="history-box">
        <h3>🗺️ Geography Clue</h3>
        <p>
          This meteorite is located in{" "}
          <strong>{selectedMeteorite.regionLabel}</strong> and in the{" "}
          <strong>{selectedMeteorite.hemisphere}</strong>. Meteorites help us
          see that amazing space events can connect to places all over Earth.
        </p>
      </div>
    </div>
  );
}
