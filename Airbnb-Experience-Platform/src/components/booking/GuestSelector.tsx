type Guests = {
  adults: number;
  children: number;
  infants: number;
  pets: number;
};

type CounterProps = {
  label: string;
  value: number;
  onChange: (nextValue: number) => void;
};

function Counter({ label, value, onChange }: CounterProps) {
  return (
    <div className="counter">
      <div>{label}</div>
      <div className="counter__controls">
        <button
          className="btn btn--small"
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
        >
          -
        </button>

        <b style={{ width: 24, textAlign: "center" }}>{value}</b>

        <button
          className="btn btn--small"
          type="button"
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}

type GuestSelectorProps = {
  guests: Guests;
  onChange: (nextGuests: Guests) => void;
};

export default function GuestSelector({ guests, onChange }: GuestSelectorProps) {
  return (
    <div style={{ marginTop: 12 }}>
      <h3>Guests</h3>

      <Counter
        label="Adults"
        value={guests.adults}
        onChange={(v) => onChange({ ...guests, adults: v })}
      />
      <Counter
        label="Children"
        value={guests.children}
        onChange={(v) => onChange({ ...guests, children: v })}
      />
      <Counter
        label="Infants"
        value={guests.infants}
        onChange={(v) => onChange({ ...guests, infants: v })}
      />
      <Counter
        label="Pets"
        value={guests.pets}
        onChange={(v) => onChange({ ...guests, pets: v })}
      />
    </div>
  );
}
