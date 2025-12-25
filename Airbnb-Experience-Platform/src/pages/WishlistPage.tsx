import { useMemo, useState } from "react";
import { properties, users } from "../data/data.js";
import Wishlist from "../components/user/Wishlist";
import { useLocalStorage } from "../hooks/useLocalStorage";


const CURRENT_USER_ID = 1;

type User = {
  id: number;
  name: string;
  email: string;
  wishlistPropertyIds?: number[];
};

type Property = {
  id: number;
  title: string;
  location: string;
  pricePerNight: number;
  imageUrl: string;
};

export default function WishlistPage() {
  const user = users.find((u: User) => u.id === CURRENT_USER_ID);

  const [wishlistIds, setWishlistIds] = useLocalStorage<number[]>(
  `wishlist:${CURRENT_USER_ID}`,
  user?.wishlistPropertyIds ?? []
);

  const wishlistProperties = useMemo<Property[]>(
    () => properties.filter((p: Property) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const removeFromWishlist = (propertyId: number) => {
    setWishlistIds((prev) => prev.filter((id) => id !== propertyId));
  };

  return (
    <div className="page">
      <h1>Wishlist</h1>
      <Wishlist items={wishlistProperties} onRemove={removeFromWishlist} />
    </div>
  );
}
