type Dates = {
  startDate: string;
  endDate: string;
};

type DatePickerProps = {
  startDate: string;
  endDate: string;
  onChange: (dates: Dates) => void;
};

export default function DatePicker({ startDate, endDate, onChange }: DatePickerProps) {
  return (
    <div className="row" style={{ gap: 12, alignItems: "end" }}>
      <div style={{ flex: 1 }}>
        <label className="label">Check-in</label>
        <input
          className="input"
          type="date"
          value={startDate}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onChange({ startDate: e.target.value, endDate })
          }
        />
      </div>

      <div style={{ flex: 1 }}>
        <label className="label">Check-out</label>
        <input
          className="input"
          type="date"
          value={endDate}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onChange({ startDate, endDate: e.target.value })
          }
        />
      </div>
    </div>
  );
}
