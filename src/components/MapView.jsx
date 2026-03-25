import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Tooltip,
  useMap,
} from "react-leaflet";
import { useStore } from "../store/useStore";

const getMarkerColor = (meteorite) => {
  const type = meteorite.recclass.toLowerCase();

  if (type.includes("iron")) return "#a855f7";
  if (meteorite.fall === "Fell") return "#fb7185";
  if (type.includes("chondrite")) return "#f59e0b";
  return "#38bdf8";
};

const getMarkerRadius = (mass, isSelected) => {
  const base = Math.max(5, Math.min(18, Math.log10(mass + 1) * 4));
  return isSelected ? base + 4 : base;
};

function FlyToSelected() {
  const map = useMap();
  const selectedMeteorite = useStore((s) => s.selectedMeteorite);

  useEffect(() => {
    if (!selectedMeteorite) return;

    map.flyTo([selectedMeteorite.reclat, selectedMeteorite.reclong], 4, {
      duration: 1.4,
    });
  }, [selectedMeteorite, map]);

  return null;
}

export default function MapView() {
  const filtered = useStore((s) => s.filtered);
  const filters = useStore((s) => s.filters);
  const discoveredIds = useStore((s) => s.discoveredIds);
  const selectedMeteorite = useStore((s) => s.selectedMeteorite);
  const selectMeteorite = useStore((s) => s.selectMeteorite);
  const selectRandomMeteorite = useStore((s) => s.selectRandomMeteorite);
  const celebrationMessage = useStore((s) => s.celebrationMessage);

  return (
    <div className="map-shell">
      <div className="space-stars"></div>

      <div className="map-badge">🗺️ Space Explorer Map</div>

      <button className="surprise-button" onClick={selectRandomMeteorite}>
        🎲 Surprise Me
      </button>

      {celebrationMessage ? (
        <div className="discovery-banner">{celebrationMessage}</div>
      ) : null}

      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "80vh", width: "100%" }}
        worldCopyJump={true}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FlyToSelected />

        {filtered.slice(0, 2000).map((m) => {
          const isSelected = selectedMeteorite?.id === m.id;
          const isHidden =
            filters.discoveryMode && !discoveredIds[m.id] && m !== filtered[0];

          const color = getMarkerColor(m);

          return (
            <CircleMarker
              key={m.id}
              center={[m.reclat, m.reclong]}
              radius={isHidden ? 4 : getMarkerRadius(m.mass, isSelected)}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: isHidden ? 0.3 : 0.85,
                weight: isSelected ? 4 : 2,
              }}
              eventHandlers={{
                click: () => selectMeteorite(m),
              }}
            >
              <Tooltip direction="top" offset={[0, -4]} opacity={1}>
                ☄️ {m.name} ({m.yearNum})
              </Tooltip>

              <Popup>
                <strong>{m.name}</strong>
                <br />
                {m.yearNum}
                <br />
                {m.recclass}
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      <div className="legend cute-legend">
        <div className="legend-title">🌈 Map Key</div>
        <div className="legend-row">
          <span className="legend-dot pink"></span>
          <span>Seen falling from the sky</span>
        </div>
        <div className="legend-row">
          <span className="legend-dot amber"></span>
          <span>Chondrite meteorite</span>
        </div>
        <div className="legend-row">
          <span className="legend-dot purple"></span>
          <span>Iron meteorite</span>
        </div>
        <div className="legend-row">
          <span className="legend-dot blue"></span>
          <span>Other meteorite types</span>
        </div>
        <div className="legend-row">
          <span>💡 Bigger circles = heavier meteorites</span>
        </div>
      </div>
    </div>
  );
}
