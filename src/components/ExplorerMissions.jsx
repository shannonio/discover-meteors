import { useStore } from "../store/useStore";

export default function ExplorerMissions() {
  const discoveredIds = useStore((s) => s.discoveredIds);
  const meteorites = useStore((s) => s.meteorites);

  const discovered = meteorites.filter((m) => discoveredIds[m.id]);

  const foundOld = discovered.some((m) => m.yearNum < 1900);
  const foundHeavy = discovered.some((m) => m.mass > 10000);
  const foundSouth = discovered.some((m) => m.reclat < 0);
  const foundEurope = discovered.some((m) => m.regionLabel === "Europe");

  const missions = [
    {
      label: "Find a meteorite recorded before 1900",
      done: foundOld,
    },
    {
      label: "Find a meteorite heavier than 10 kg",
      done: foundHeavy,
    },
    {
      label: "Find one in the Southern Hemisphere",
      done: foundSouth,
    },
    {
      label: "Find one in Europe",
      done: foundEurope,
    },
  ];

  return (
    <div className="panel mission-panel">
      <h2>🚀 Explorer Missions</h2>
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
