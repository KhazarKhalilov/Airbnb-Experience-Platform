import { useMemo, useState } from "react";
import {
  properties as initialProperties,
  savedSearches,
  users,
} from "../data/data.js";

import SearchFilters from "../components/search/SearchFilters.js";
import SearchResults from "../components/search/SearchResults.js";
import MapView from "../components/search/MapView.js";
import SavedSearches from "../components/search/SavedSearches.js";


const CURRENT_USER_ID = 1;

type Sort = "relevance" | "price_asc" | "price_desc";

type Filters = {
  location: string;
  minPrice: string; // keep as string (input value)
  maxPrice: string; // keep as string (input value)
  sort: Sort;
};

type Property = {
  id: number;
  title: string;
  location: string;
  description: string;
  pricePerNight: number;
  imageUrl: string;
  images?: string[];
  rating?: number;
};

type User = {
  id: number;
  name: string;
  email: string;
  wishlistPropertyIds?: number[];
};

type SavedSearch = {
  id: number;
  userId: number;
  name: string;
  location: string;
  dateRange: { startDate: string; endDate: string };
  createdAt: string;
};

export default function SearchPage() {
  const currentUser = users.find((u: User) => u.id === CURRENT_USER_ID);

  const [filters, setFilters] = useState<Filters>({
    location: "",
    minPrice: "",
    maxPrice: "",
    sort: "relevance",
  });

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = useMemo<Property[]>(() => {
    let list = [...(initialProperties as Property[])];

    if (filters.location.trim()) {
      const q = filters.location.trim().toLowerCase();
      list = list.filter((p) => p.location.toLowerCase().includes(q));
    }

    if (filters.minPrice !== "") {
      const min = Number(filters.minPrice);
      list = list.filter((p) => p.pricePerNight >= min);
    }

    if (filters.maxPrice !== "") {
      const max = Number(filters.maxPrice);
      list = list.filter((p) => p.pricePerNight <= max);
    }

    if (filters.sort === "price_asc") {
      list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (filters.sort === "price_desc") {
      list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    }

    return list;
  }, [filters]);

  const userSaved = savedSearches.filter(
    (s: SavedSearch) => s.userId === CURRENT_USER_ID
  );

  return (
    <div className="page">
      <div className="page__header">
        <h1>Find your next stay</h1>
        <p className="muted">Searching as: {currentUser?.name}</p>
      </div>

      <SearchFilters filters={filters} onChange={setFilters} />

      <div className="grid2">
        <div>
          <SearchResults
            properties={filtered}
            selectedId={selectedId ?? undefined}
            onSelect={setSelectedId}
            
          />
        </div>

        <div>
          <MapView
            properties={filtered}
            selectedId={selectedId ?? undefined}
            onSelect={setSelectedId}
          />

          <div style={{ marginTop: 16 }}>
            <SavedSearches
              searches={userSaved}
              onApply={(s) =>
                setFilters((f) => ({ ...f, location: s.location }))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
