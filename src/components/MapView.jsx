import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Tooltip,
  Marker,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { useStore } from "../store/useStore";

const getMarkerColor = (meteorite) => {
  const type = meteorite.recclass.toLowerCase();

  if (type.includes("iron")) return "#7c3aed"; // purple
  if (
    type.includes("chondrite") ||
    type.startsWith("h") ||
    type.startsWith("l")
  )
    return "#f59e0b"; // orange
  if (meteorite.fall === "Fell") return "#fb7185"; // red
  return "#38bdf8"; // blue
};

const getMarkerRadius = (mass) => {
  return Math.max(5, Math.min(18, Math.log10(mass + 1) * 4));
};

function FlyToSelected() {
  const map = useMap();
  const selectedMeteorite = useStore((s) => s.selectedMeteorite);

  useEffect(() => {
    if (!selectedMeteorite) return;

    map.flyTo([selectedMeteorite.reclat, selectedMeteorite.reclong], 6, {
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

  const selectedMeteoriteIcon = useMemo(() => {
    return L.divIcon({
      className: "selected-meteorite-icon",
      html: `
        <div class="meteor-emoji-marker">
          <span class="meteor-emoji">☄️</span>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });
  }, []);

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
        style={{ height: "100%", width: "100%" }}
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

          if (isSelected) return null;

          const color = getMarkerColor(m);

          return (
            <CircleMarker
              key={m.id}
              center={[m.reclat, m.reclong]}
              radius={isHidden ? 4 : getMarkerRadius(m.mass)}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: isHidden ? 0.3 : 0.85,
                weight: 2,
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

        {selectedMeteorite && (
          <Marker
            position={[selectedMeteorite.reclat, selectedMeteorite.reclong]}
            icon={selectedMeteoriteIcon}
            eventHandlers={{
              click: () => selectMeteorite(selectedMeteorite),
            }}
          >
            <Tooltip direction="top" offset={[0, -12]} opacity={1} permanent>
              ✨ Selected: {selectedMeteorite.name}
            </Tooltip>

            <Popup>
              <strong>{selectedMeteorite.name}</strong>
              <br />
              {selectedMeteorite.yearNum}
              <br />
              {selectedMeteorite.recclass}
            </Popup>
          </Marker>
        )}
      </MapContainer>

      <div className="legend cute-legend">
        <div className="legend-title">☄️ Meteorite Map Key</div>

        <div className="legend-row">
          <span className="legend-dot purple"></span>
          <span>Iron meteorites (made mostly of metal)</span>
        </div>

        <div className="legend-row">
          <span className="legend-dot amber"></span>
          <span>Chondrites (rocky meteorites)</span>
        </div>

        <div className="legend-row">
          <span className="legend-dot pink"></span>
          <span>Seen falling from the sky</span>
        </div>

        <div className="legend-row">
          <span className="legend-dot blue"></span>
          <span>Other space rocks</span>
        </div>
      </div>
    </div>
  );
}
