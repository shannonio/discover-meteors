import { useEffect } from "react";
import { useStore } from "../store/useStore";

export default function TimeControls() {
  const filters = useStore((s) => s.filters);
  const setFilters = useStore((s) => s.setFilters);

  useEffect(() => {
    if (!filters.playing) return;

    const id = setInterval(() => {
      if (filters.year >= 2020) {
        setFilters({ playing: false });
        return;
      }
      setFilters({ year: filters.year + 1 });
    }, 350);

    return () => clearInterval(id);
  }, [filters.playing, filters.year, setFilters]);

  return (
    <div className="panel">
      <h2>🕰️ Timeline Explorer</h2>

      <div className="timeline-row">
        <button
          className="cute-button"
          onClick={() => setFilters({ playing: !filters.playing })}
        >
          {filters.playing ? "Pause" : "Play"}
        </button>

        <span className="year-badge">{filters.year}</span>
      </div>

      <input
        className="slider"
        type="range"
        min="1800"
        max="2020"
        value={filters.year}
        onChange={(e) => setFilters({ year: Number(e.target.value) })}
      />

      <div className="filter-row">
        <label>Type of record</label>
        <select
          className="select"
          value={filters.fall}
          onChange={(e) => setFilters({ fall: e.target.value })}
        >
          <option value="all">All</option>
          <option value="Fell">Fell</option>
          <option value="Found">Found</option>
        </select>
      </div>
    </div>
  );
}
