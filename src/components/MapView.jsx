import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { useStore } from "../store/useStore";

const getMarkerColor = (meteorite) => {
  const type = meteorite.recclass.toLowerCase();

  if (type.includes("iron")) return "#7c3aed";
  if (meteorite.fall === "Fell") return "#fb7185";
  if (type.includes("chondrite")) return "#f59e0b";
  return "#38bdf8";
};

const getMarkerRadius = (mass) => {
  return Math.max(5, Math.min(18, Math.log10(mass + 1) * 4));
};

export default function MapView() {
  const filtered = useStore((s) => s.filtered);
  const filters = useStore((s) => s.filters);
  const discoveredIds = useStore((s) => s.discoveredIds);
  const selectMeteorite = useStore((s) => s.selectMeteorite);

  console.log("filtered count:", filtered.length);
  console.log("first meteorite:", filtered[0]);

  return (
    <div className="map-shell">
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

        <MarkerClusterGroup chunkedLoading>
          {filtered.map((m) => {
            const isHidden =
              filters.discoveryMode &&
              !discoveredIds[m.id] &&
              m !== filtered[0];

            return (
              <CircleMarker
                key={m.id}
                center={[m.reclat, m.reclong]}
                radius={isHidden ? 4 : getMarkerRadius(m.mass)}
                pathOptions={{
                  color: getMarkerColor(m),
                  fillColor: getMarkerColor(m),
                  fillOpacity: isHidden ? 0.35 : 0.8,
                  weight: 2,
                }}
                eventHandlers={{
                  click: () => selectMeteorite(m),
                }}
              >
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
        </MarkerClusterGroup>
      </MapContainer>

      <div className="legend">
        <div className="legend-title">Map Key</div>
        <div className="legend-row">
          <span className="legend-dot pink"></span>
          <span>Recorded as Fell</span>
        </div>
        <div className="legend-row">
          <span className="legend-dot amber"></span>
          <span>Chondrite type</span>
        </div>
        <div className="legend-row">
          <span className="legend-dot purple"></span>
          <span>Iron meteorite</span>
        </div>
        <div className="legend-row">
          <span className="legend-dot blue"></span>
          <span>Other types</span>
        </div>
      </div>
    </div>
  );
}
