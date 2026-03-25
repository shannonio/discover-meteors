import { useStore } from "../store/useStore";

export default function TopBar() {
  const filters = useStore((s) => s.filters);
  const setFilters = useStore((s) => s.setFilters);

  return (
    <div className="topbar">
      <div>
        <h1 className="app-title">☄️ Meteorite Adventure Explorer</h1>
        <p className="app-subtitle">
          Explore space rocks, discover cool facts, and learn about our world.
        </p>
      </div>

      <div className="topbar-controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search meteorite name or type..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />

        <label className="toggle-pill">
          <input
            type="checkbox"
            checked={filters.discoveryMode}
            onChange={(e) => setFilters({ discoveryMode: e.target.checked })}
          />
          <span>🔎 Discovery Mode</span>
        </label>
      </div>
    </div>
  );
}
