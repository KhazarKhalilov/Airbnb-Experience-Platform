type Property = {
  id: number;
  title: string;
  location: string;
  description: string;
  pricePerNight: number;
  imageUrl: string;
};

type PropertyCardProps = {
  property: Property;
  selected?: boolean;
  onClick?: () => void;

  // ✅ NEW
  isWishlisted?: boolean;
  onToggleWishlist?: (propertyId: number) => void;
};

export default function PropertyCard({
  property,
  onClick,
  selected = false,
  isWishlisted = false,
  onToggleWishlist,
}: PropertyCardProps) {
  return (
    
    <button
      type="button"
      className={`card propertyCard ${selected ? "propertyCard--active" : ""}`}
      onClick={onClick}
    >
      {/* image wrapper so we can position the heart */}
      <div style={{ position: "relative" }}>
        <img
          className="propertyCard__img"
          src={property.imageUrl}
          alt={property.title}
        />

        
      </div>

      <div className="propertyCard__body">
        <div className="propertyCard__top">
          <div className="propertyCard__title">{property.title}</div>
          <div className="propertyCard__price">${property.pricePerNight}/night</div>
        </div>

        <div className="muted">{property.location}</div>
        <div className="muted">{property.description}</div>
      </div>
    </button>

   
  );
}
