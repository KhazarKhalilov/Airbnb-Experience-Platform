import { users, savedSearches } from "../data/data.js";
import UserProfile from "../components/user/UserProfile";
import SavedSearches from "../components/search/SavedSearches";

const CURRENT_USER_ID = 1;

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

export default function ProfilePage() {
  const user = users.find((u: User) => u.id === CURRENT_USER_ID);
  const mySaved = savedSearches.filter((s: SavedSearch) => s.userId === CURRENT_USER_ID);

  return (
    <div className="page">
      <h1>Profile</h1>
      <UserProfile user={user} />

      <h2 style={{ marginTop: 24 }}>Saved searches</h2>
      <SavedSearches searches={mySaved} />
    </div>
  );
}
