import { useMemo, useState } from "react";

type Property = {
  imageUrl?: string;
  images?: string[];
};

type PropertyGalleryProps = {
  property?: Property;
};

export default function PropertyGallery({ property }: PropertyGalleryProps) {
  const images = useMemo<string[]>(() => {
    if (property?.images?.length) return property.images;
    if (property?.imageUrl) return [property.imageUrl];
    return [];
  }, [property]);

  const [active, setActive] = useState<number>(0);

  if (!images.length) return null;

  return (
    <div className="card">
      <img
        className="galleryMain"
        src={images[active]}
        alt="Property"
      />

      {images.length > 1 && (
        <div className="galleryThumbs">
          {images.map((src, idx) => (
            <button
              key={idx}
              type="button"
              className={`thumb ${idx === active ? "thumb--active" : ""}`}
              onClick={() => setActive(idx)}
            >
              <img src={src} alt={`thumb-${idx}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
