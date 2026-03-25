import { useStore } from "../store/useStore";

export default function Insights() {
  const filtered = useStore((s) => s.filtered);
  const discoveredIds = useStore((s) => s.discoveredIds);

  if (!filtered.length) {
    return (
      <div className="panel">
        <h2>🌟 Space Snapshot</h2>
        <p>No meteorites match your current filters yet.</p>
      </div>
    );
  }

  const largest = filtered.reduce((a, b) => (a.mass > b.mass ? a : b));

  const byYear = {};
  filtered.forEach((m) => {
    byYear[m.yearNum] = (byYear[m.yearNum] || 0) + 1;
  });

  const peakYear = Object.entries(byYear).sort((a, b) => b[1] - a[1])[0]?.[0];

  return (
    <div className="panel">
      <h2>🌟 Space Snapshot</h2>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Visible meteorites</div>
          <div className="stat-value">{filtered.length}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Discoveries made</div>
          <div className="stat-value">{Object.keys(discoveredIds).length}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Peak year</div>
          <div className="stat-value">{peakYear}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Largest visible</div>
          <div className="stat-value">{largest.name}</div>
        </div>
      </div>
    </div>
  );
}
