type Property = {
  location: string;
};

type PropertyMapProps = {
  property: Property;
};

export default function PropertyMap({ property }: PropertyMapProps) {
  return (
    <div className="card" style={{ marginTop: 16 }}>
      <h2>Location</h2>
      <p className="muted">Map placeholder (no map library used)</p>

      <div className="mapBox">
        <div>📍 {property.location}</div>
      </div>
    </div>
  );
}
