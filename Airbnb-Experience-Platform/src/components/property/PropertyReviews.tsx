import { useState } from "react";
import ReviewSystem from "../user/ReviewSystem";

type Review = {
  id: number;
  userId: number;
  rating: number;
  createdAt: string;
  comment: string;
};

export type NewReviewInput = {
  rating: number;
  comment: string;
};

type PropertyReviewsProps = {
  reviews?: Review[];
  getUserName?: (userId: number) => string;
  onAddReview: (review: NewReviewInput) => void;
};

export default function PropertyReviews({
  reviews,
  getUserName,
  onAddReview,
}: PropertyReviewsProps) {
  const [showForm, setShowForm] = useState<boolean>(false);

  return (
    <div className="card" style={{ marginTop: 16 }}>
      <div className="row">
        <h2>Reviews</h2>
        <button
          type="button"
          className="btn"
          onClick={() => setShowForm((s) => !s)}
        >
          {showForm ? "Close" : "Add review"}
        </button>
      </div>

      {showForm && <ReviewSystem onSubmit={onAddReview} />}

      <div className="stack" style={{ marginTop: 12 }}>
        {(!reviews || reviews.length === 0) && (
          <p className="muted">No reviews yet.</p>
        )}

        {reviews?.map((r) => (
          <div key={r.id} className="review">
            <div className="review__top">
              <b>{getUserName?.(r.userId)}</b>
              <span>⭐ {r.rating}</span>
            </div>
            <div className="muted">{r.createdAt}</div>
            <p style={{ marginTop: 6 }}>{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
