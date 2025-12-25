import { useNavigate } from "react-router-dom";

type BookingStatus = "confirmed" | "pending" | "cancelled" | "completed" | string;

type Booking = {
  id: number;
  propertyId: number;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  totalPrice: number;
};

type Property = {
  id: number;
  title: string;
  imageUrl?: string;
};

type BookingHistoryProps = {
  bookings?: Booking[];
  properties: Property[];
};

export default function BookingHistory({ bookings, properties }: BookingHistoryProps) {
  const nav = useNavigate();

  if (!bookings || bookings.length === 0) {
    return <div className="card">No bookings yet.</div>;
  }

  const getProperty = (id: number): Property | undefined =>
    properties.find((p) => p.id === id);

  return (
    <div className="stack">
      {bookings.map((b) => {
        const p = getProperty(b.propertyId);

        return (
          <div key={b.id} className="card">
            <div className="row">
              <div>
                <h3 style={{ margin: 0 }}>{p?.title ?? "Property"}</h3>
                <div className="muted">
                  {b.startDate} → {b.endDate} • {b.status}
                </div>
              </div>

              <div className="priceTag">${b.totalPrice}</div>
            </div>

            {p?.imageUrl && (
              <img className="miniImg" src={p.imageUrl} alt={p.title ?? "Property"} />
            )}

            <button
              type="button"
              className="btn"
              onClick={() => nav(`/property/${b.propertyId}`)}
              style={{ marginTop: 12 }}
            >
              View property
            </button>
          </div>
        );
      })}
    </div>
  );
}
