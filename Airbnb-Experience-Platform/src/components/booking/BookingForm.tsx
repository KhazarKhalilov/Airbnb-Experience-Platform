import { useMemo, useState } from "react";
import DatePicker from "./DatePicker";
import GuestSelector from "./GuestSelector";
import PriceCalculator from "./PriceCalculator";
import PaymentForm from "./PaymentForm";
import { useToast } from "../shared/Toast";

/* ---------------- TYPES ---------------- */

type Dates = {
  startDate: string;
  endDate: string;
};

type Guests = {
  adults: number;
  children: number;
  infants: number;
  pets: number;
};

type Payment = {
  cardNumber: string;
  expiry: string;
  cvc: string;
};

type Property = {
  id: number;
  pricePerNight: number;
};

type BookingPayload = {
  propertyId: number;
  startDate: string;
  endDate: string;
  guests: Guests;
  payment: Payment;
  totalPrice: number;
};

type BookingFormProps = {
  property: Property;
  onConfirm?: (payload: BookingPayload) => void;
};

/* ---------------- HELPERS ---------------- */

function calcTotal(
  pricePerNight: number,
  startDate: string,
  endDate: string
): number {
  if (!startDate || !endDate) return 0;

  const s = new Date(startDate);
  const e = new Date(endDate);

  const nights = Math.ceil(
    (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (!Number.isFinite(nights) || nights <= 0) return 0;

  const subtotal = nights * pricePerNight;
  const cleaning = 25;
  const service = Math.round(subtotal * 0.08);

  return subtotal + cleaning + service;
}

/* ---------------- COMPONENT ---------------- */

export default function BookingForm({
  property,
  onConfirm,
}: BookingFormProps) {
  const { showToast } = useToast();

  const [dates, setDates] = useState<Dates>({
    startDate: "",
    endDate: "",
  });

  const [guests, setGuests] = useState<Guests>({
    adults: 2,
    children: 0,
    infants: 0,
    pets: 0,
  });

  const [payment, setPayment] = useState<Payment>({
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const total = useMemo(
    () =>
      calcTotal(
        property.pricePerNight,
        dates.startDate,
        dates.endDate
      ),
    [property.pricePerNight, dates]
  );

  const canBook = total > 0 && guests.adults > 0;

  const submit = () => {
    if (!canBook) {
      showToast("Pick valid dates and at least 1 adult.", "error");
      return;
    }

    onConfirm?.({
      propertyId: property.id,
      startDate: dates.startDate,
      endDate: dates.endDate,
      guests,
      payment,
      totalPrice: total,
    });
  };

  return (
    <div className="card sticky">
      <h2>Book</h2>

      <DatePicker
        startDate={dates.startDate}
        endDate={dates.endDate}
        onChange={setDates}
      />

      <GuestSelector guests={guests} onChange={setGuests} />

      <PriceCalculator
        pricePerNight={property.pricePerNight}
        startDate={dates.startDate}
        endDate={dates.endDate}
      />

      <PaymentForm payment={payment} onChange={setPayment} />

      <button
        className="btn btn--full"
        onClick={submit}
        style={{ marginTop: 16 }}
      >
        Confirm booking (demo)
      </button>

      <p className="muted" style={{ marginTop: 8 }}>
        This is demo booking — it logs data + navigates to Trips.
      </p>
    </div>
  );
}
