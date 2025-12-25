function daysBetween(start: string, end: string): number {
  if (!start || !end) return 0;

  const s = new Date(start);
  const e = new Date(end);

  const diff = e.getTime() - s.getTime();
  const nights = Math.ceil(diff / (1000 * 60 * 60 * 24));

  return Number.isFinite(nights) ? Math.max(0, nights) : 0;
}

type PriceCalculatorProps = {
  pricePerNight: number;
  startDate: string;
  endDate: string;
};

export default function PriceCalculator({
  pricePerNight,
  startDate,
  endDate,
}: PriceCalculatorProps) {
  const nights = daysBetween(startDate, endDate);
  const subtotal = nights * pricePerNight;

  const cleaning = nights > 0 ? 25 : 0;
  const service = nights > 0 ? Math.round(subtotal * 0.08) : 0;
  const total = subtotal + cleaning + service;

  return (
    <div style={{ marginTop: 12 }}>
      <h3>Price</h3>

      <div className="priceRow">
        <span>Nights</span>
        <b>{nights}</b>
      </div>

      <div className="priceRow">
        <span>
          ${pricePerNight} × {nights}
        </span>
        <b>${subtotal}</b>
      </div>

      <div className="priceRow">
        <span>Cleaning fee</span>
        <b>${cleaning}</b>
      </div>

      <div className="priceRow">
        <span>Service fee</span>
        <b>${service}</b>
      </div>

      <hr />

      <div className="priceRow">
        <span>
          <b>Total</b>
        </span>
        <b>${total}</b>
      </div>
    </div>
  );
}
