type Property = {
  id: number;
  title: string;
  location: string;
  description: string;
  pricePerNight: number;
  rating?: number;
};

type PropertyDetailsProps = {
  property: Property;
};

export default function PropertyDetails({ property }: PropertyDetailsProps) {
  return (
    <div className="card">
      <h2>About this place</h2>
      <p>{property.description}</p>

      <div style={{ marginTop: 12 }}>
        <div>
          <b>Location:</b> {property.location}
        </div>
        <div>
          <b>Price:</b> ${property.pricePerNight} per night
        </div>
        <div>
          <b>Rating:</b> ⭐ {property.rating ?? 4.5}
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <h3>Amenities (demo)</h3>
        <ul className="list">
          <li>Wi-Fi</li>
          <li>Kitchen</li>
          <li>Air conditioning</li>
          <li>Washer</li>
        </ul>
      </div>
    </div>
  );
}
