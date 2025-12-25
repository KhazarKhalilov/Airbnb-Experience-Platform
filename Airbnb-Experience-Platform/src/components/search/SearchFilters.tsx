type Filters = {
  location: string;
  minPrice: string;
  maxPrice: string;
  sort: "relevance" | "price_asc" | "price_desc";
};

type SearchFiltersProps = {
  filters: Filters;
  onChange: (nextFilters: Filters) => void;
};

export default function SearchFilters({
  filters,
  onChange,
}: SearchFiltersProps) {
  return (
    <div className="card">
      <div className="filters">
        <div>
          <label className="label">Location</label>
          <input
            className="input"
            value={filters.location}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onChange({ ...filters, location: e.target.value })
            }
            placeholder="e.g., Baku, London..."
          />
        </div>

        <div>
          <label className="label">Min $</label>
          <input
            className="input"
            type="number"
            min={0}
            value={filters.minPrice}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onChange({ ...filters, minPrice: e.target.value })
            }
            placeholder="0"
          />
        </div>

        <div>
          <label className="label">Max $</label>
          <input
            className="input"
            type="number"
            min={0}
            value={filters.maxPrice}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              onChange({ ...filters, maxPrice: e.target.value })
            }
            placeholder="500"
          />
        </div>

        <div>
          <label className="label">Sort</label>
          <select
            className="input"
            value={filters.sort}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onChange({
                ...filters,
                sort: e.target.value as Filters["sort"],
              })
            }
          >
            <option value="relevance">Relevance</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
          </select>
        </div>

        <button
          type="button"
          className="btn"
          onClick={() =>
            onChange({
              location: "",
              minPrice: "",
              maxPrice: "",
              sort: "relevance",
            })
          }
        >
          Clear
        </button>
      </div>
    </div>
  );
}
