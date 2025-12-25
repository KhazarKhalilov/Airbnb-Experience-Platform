import { useLocalStorage } from "./useLocalStorage";

export function useWishlist(userId: number) {
  const [wishlistIds, setWishlistIds] = useLocalStorage<number[]>(
    `wishlist:${userId}`,
    []
  );

  const toggleWishlist = (propertyId: number) => {
    setWishlistIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [propertyId, ...prev]
    );
  };

  return { wishlistIds, toggleWishlist, setWishlistIds };
}
