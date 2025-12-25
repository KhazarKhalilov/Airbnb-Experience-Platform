import { useNavigate } from "react-router-dom";
import PropertyCard from "../property/PropertyCard";

type Property = {
  id: number;
  title: string;
  location: string;
  description: string;
  pricePerNight: number;
  imageUrl: string;
  rating?: number;
  images?: string[];
};



type SearchResultsProps = {
  properties: Property[];
  selectedId?: number;
  onSelect?: (propertyId: number) => void;

 
};

export default function SearchResults({
  properties,
  selectedId,
  onSelect,
}: SearchResultsProps) {
  const nav = useNavigate();

  if (!properties.length) {
    return (
      <div className="card">
        <p>No results. Try changing filters.</p>
      </div>
    );
  }

  return (
    <div className="stack">
      {properties.map((p) => (
        <PropertyCard
          key={p.id}
          property={p}
          selected={selectedId === p.id}
          onClick={() => {
            onSelect?.(p.id);
            nav(`/property/${p.id}`);
          }}
        />
      ))}
    </div>
  );
}
