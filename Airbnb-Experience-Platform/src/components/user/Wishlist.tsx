import { useNavigate } from "react-router-dom";

type Property = {
  id: number;
  title: string;
  location: string;
  pricePerNight: number;
  imageUrl: string;
};

type WishlistProps = {
  items?: Property[];
  onRemove?: (propertyId: number) => void;
};

export default function Wishlist({ items, onRemove }: WishlistProps) {
  const nav = useNavigate();

  if (!items || items.length === 0) {
    return <div className="card">Wishlist is empty.</div>;
  }

  return (
    <div className="stack">
      {items.map((p) => (
        <div key={p.id} className="card">
          <div className="row">
            <div>
              <h3 style={{ margin: 0 }}>{p.title}</h3>
              <div className="muted">{p.location}</div>
            </div>
            <div className="priceTag">${p.pricePerNight}/night</div>
          </div>

          <img className="miniImg" src={p.imageUrl} alt={p.title} />

          <div className="row" style={{ marginTop: 12 }}>
            <button
              type="button"
              className="btn"
              onClick={() => nav(`/property/${p.id}`)}
            >
              Open
            </button>

            <button
              type="button"
              className="btn btn--danger"
              onClick={() => onRemove?.(p.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
