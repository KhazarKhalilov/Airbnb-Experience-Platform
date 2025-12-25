import { bookings, properties, users } from "../data/data.js";
import BookingHistory from "../components/user/BookingHistory";

const CURRENT_USER_ID = 1;

type User = {
  id: number;
  name: string;
  email: string;
};

type Booking = {
  id: number;
  propertyId: number;
  userId: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: string;
};

export default function TripsPage() {
  const user = users.find((u: User) => u.id === CURRENT_USER_ID);
  const myBookings = bookings.filter(
    (b: Booking) => b.userId === CURRENT_USER_ID
  );

  return (
    <div className="page">
      <h1>Trips</h1>
      <p className="muted">Trips for: {user?.name}</p>

      <BookingHistory
        bookings={myBookings}
        properties={properties}
      />
    </div>
  );
}
