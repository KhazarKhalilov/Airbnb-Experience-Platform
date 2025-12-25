type Property = {
  id: number;
  title: string;
  location: string;
};

type MapViewProps = {
  properties: Property[];
  selectedId?: number;
  onSelect?: (propertyId: number) => void;
};

export default function MapView({
  properties,
  selectedId,
  onSelect,
}: MapViewProps) {
  return (
    <div className="card">
      <h3>Map (demo)</h3>
      <p className="muted">
        No map library used — this is a clickable list pretending to be markers.
      </p>

      <div className="stack" style={{ marginTop: 12 }}>
        {properties.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`mapItem ${
              selectedId === p.id ? "mapItem--active" : ""
            }`}
            onClick={() => onSelect?.(p.id)}
          >
            📍 {p.location} — {p.title}
          </button>
        ))}
      </div>
    </div>
  );
}
