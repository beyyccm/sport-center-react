export default function ReviewCard({ review }) {
  return (
    <div className="card reviewCard">
      <div className="reviewTop">
        <img src={review.img} alt={review.name} className="reviewImg" />
        <div>
          <div className="reviewName">{review.name}</div>
          <div className="reviewRole">{review.role}</div>
        </div>
      </div>
      <p style={{ color: "var(--muted)" }}>{review.text}</p>
    </div>
  );
}
