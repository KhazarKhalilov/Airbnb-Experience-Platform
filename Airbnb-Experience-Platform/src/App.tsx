import "./index.css";
import { Routes, Route, Navigate, Link } from "react-router-dom";

import SearchPage from "./pages/SearchPage";
import PropertyPage from "./pages/PropertyPage";
import ProfilePage from "./pages/ProfilePage";
import TripsPage from "./pages/TripsPage";
import WishlistPage from "./pages/WishlistPage";

import { ToastProvider } from "./components/shared/Toast";

function Navbar() {
  return (
    <nav className="nav">
      <Link to="/" className="nav__brand">
        Airbnb Experience
      </Link>

      <div className="nav__links">
        <Link to="/">Search</Link>
        <br />
        <Link to="/wishlist">Wishlist</Link>
        <br />
        <Link to="/trips">Trips</Link>
        <br />
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/property/:id" element={<PropertyPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/trips" element={<TripsPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ToastProvider>
  );
}
