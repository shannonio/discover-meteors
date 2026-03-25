import { useMemo } from "react";
import { useStore } from "../store/useStore";

export default function ExplorerMissions() {
  const discoveredIds = useStore((s) => s.discoveredIds);
  const meteorites = useStore((s) => s.meteorites);

  const discovered = useMemo(() => {
    return meteorites.filter((m) => discoveredIds[m.id]);
  }, [meteorites, discoveredIds]);

  const missions = useMemo(() => {
    return [
      {
        label: "Find a meteorite recorded before 1900",
        done: discovered.some((m) => m.yearNum < 1900),
      },
      {
        label: "Find a meteorite heavier than 10 kg",
        done: discovered.some((m) => m.mass > 10000),
      },
      {
        label: "Find one in the Southern Hemisphere",
        done: discovered.some((m) => m.reclat < 0),
      },
      {
        label: "Find one in Europe",
        done: discovered.some((m) => m.regionLabel === "Europe"),
      },
    ];
  }, [discovered]);

  return (
    <div className="tab-section">
      <h3>Explorer Missions</h3>
      <div className="mission-list">
        {missions.map((mission) => (
          <div key={mission.label} className="mission-item">
            <span>{mission.done ? "✅" : "⭐"}</span>
            <span>{mission.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
