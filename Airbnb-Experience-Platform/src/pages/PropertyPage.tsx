import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { properties, reviews as initialReviews, users } from "../data/data.js";

import PropertyGallery from "../components/property/PropertyGallery";
import PropertyDetails from "../components/property/PropertyDetails";
import PropertyReviews from "../components/property/PropertyReviews";
import PropertyMap from "../components/property/PropertyMap";

import BookingForm from "../components/booking/BookingForm";
import { useToast } from "../components/shared/Toast";

const CURRENT_USER_ID = 1;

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

type Review = {
  id: number;
  propertyId: number;
  userId: number;
  rating: number;
  comment: string;
  createdAt: string;
};

type NewReviewInput = {
  rating: number;
  comment: string;
};

type Guests = {
  adults: number;
  children: number;
  infants: number;
  pets: number;
};

type Payment = {
  cardNumber: string;
  expiry: string;
  cvc: string;
};

type BookingPayload = {
  propertyId: number;
  startDate: string;
  endDate: string;
  guests: Guests;
  payment: Payment;
  totalPrice: number;
};

export default function PropertyPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const { showToast } = useToast();

  const propertyId = Number(id);
  const property = useMemo<Property | undefined>(
    () => properties.find((p: Property) => p.id === propertyId),
    [propertyId]
  );

  const [reviews, setReviews] = useState<Review[]>(initialReviews as Review[]);

  const propertyReviews = reviews.filter((r) => r.propertyId === propertyId);

  if (!property) {
    return (
      <div className="page">
        <h2>Property not found</h2>
        <button type="button" className="btn" onClick={() => nav("/")}>
          Back to search
        </button>
      </div>
    );
  }

  const handleNewReview = ({ rating, comment }: NewReviewInput) => {
    const newReview: Review = {
      id: Date.now(),
      propertyId,
      userId: CURRENT_USER_ID,
      rating,
      comment,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setReviews((prev) => [newReview, ...prev]);
    showToast("Review added!", "success");
  };

  const handleBooking = (bookingData: BookingPayload) => {
    console.log("BOOKING:", bookingData);
    showToast("Booking created (demo) ✅", "success");
    nav("/trips");
  };

  const getUserName = (userId: number) =>
    users.find((u: User) => u.id === userId)?.name ?? "User";

  return (
    <div className="page">
      <button type="button" className="link" onClick={() => nav("/")}>
        ← Back
      </button>

      <div className="propertyTop">
        <div>
          <h1>{property.title}</h1>
          <p className="muted">
            {property.location} • ⭐ {property.rating ?? 4.5}
          </p>
        </div>
        <div className="priceTag">${property.pricePerNight}/night</div>
      </div>

      <PropertyGallery property={property} />

      <div className="grid2" style={{ marginTop: 16 }}>
        <div>
          <PropertyDetails property={property} />
          <PropertyMap property={property} />
          <PropertyReviews
            reviews={propertyReviews}
            getUserName={getUserName}
            onAddReview={handleNewReview}
          />
        </div>

        <div>
          <BookingForm property={property} onConfirm={handleBooking} />
        </div>
      </div>
    </div>
  );
}
