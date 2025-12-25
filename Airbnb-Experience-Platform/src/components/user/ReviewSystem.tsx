import { useState } from "react";

type NewReview = {
  rating: number;
  comment: string;
};

type ReviewSystemProps = {
  onSubmit?: (review: NewReview) => void;
};

export default function ReviewSystem({ onSubmit }: ReviewSystemProps) {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");

  const submit = () => {
    if (!comment.trim()) return;

    onSubmit?.({
      rating,
      comment: comment.trim(),
    });

    setComment("");
    setRating(5);
  };

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h3>Add a review</h3>

      <label className="label">Rating</label>
      <select
        className="input"
        value={rating}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          setRating(Number(e.target.value))
        }
      >
        <option value={5}>5</option>
        <option value={4}>4</option>
        <option value={3}>3</option>
        <option value={2}>2</option>
        <option value={1}>1</option>
      </select>

      <label className="label" style={{ marginTop: 12 }}>
        Comment
      </label>
      <textarea
        className="input"
        rows={3}
        value={comment}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          setComment(e.target.value)
        }
        placeholder="Write something..."
      />

      <button
        type="button"
        className="btn"
        onClick={submit}
        style={{ marginTop: 12 }}
      >
        Submit
      </button>
    </div>
  );
}
