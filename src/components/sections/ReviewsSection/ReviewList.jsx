import ReviewCard from "./ReviewCard.jsx";

export default function ReviewList({ reviews }) {
  return (
    <div className="grid reviewGrid">
      {reviews.map((r) => (
        <ReviewCard key={r.name} review={r} />
      ))}
    </div>
  );
}
