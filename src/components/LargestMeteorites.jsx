import { useMemo } from "react";
import { useStore } from "../store/useStore";
import { formatMass } from "../utils/facts";

export default function LargestMeteorites() {
  const filtered = useStore((s) => s.filtered);
  const selectMeteorite = useStore((s) => s.selectMeteorite);

  const topFive = useMemo(() => {
    return [...filtered].sort((a, b) => b.mass - a.mass).slice(0, 3);
  }, [filtered]);

  return (
    <div className="panel">
      <h2>🏆 Giant Space Rocks</h2>

      {topFive.length === 0 ? (
        <p>No meteorites to rank right now.</p>
      ) : (
        <div className="list-stack">
          {topFive.map((m, index) => (
            <button
              key={m.id}
              className="list-card"
              onClick={() => selectMeteorite(m)}
            >
              <span>
                {index + 1}. {m.name}
              </span>
              <span>{formatMass(m.mass)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
