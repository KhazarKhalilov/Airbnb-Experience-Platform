type DateRange = {
  startDate: string;
  endDate: string;
};

type SavedSearch = {
  id: number;
  name: string;
  location: string;
  dateRange: DateRange;
};

type SavedSearchesProps = {
  searches?: SavedSearch[];
  onApply?: (search: SavedSearch) => void;
};

export default function SavedSearches({
  searches,
  onApply,
}: SavedSearchesProps) {
  if (!searches || searches.length === 0) {
    return (
      <div className="card">
        <h3>Saved searches</h3>
        <p className="muted">No saved searches yet.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Saved searches</h3>

      <div className="stack" style={{ marginTop: 12 }}>
        {searches.map((s) => (
          <button
            key={s.id}
            type="button"
            className="savedSearch"
            onClick={() => onApply?.(s)}
          >
            <div className="savedSearch__title">{s.name}</div>
            <div className="muted">
              {s.location} • {s.dateRange.startDate} →{" "}
              {s.dateRange.endDate}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
