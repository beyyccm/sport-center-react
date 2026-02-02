import Container from "../../common/Container.jsx";
import SectionTitle from "../../common/SectionTitle.jsx";
import { reviews } from "../../../data/reviews.js";
import ReviewList from "./ReviewList.jsx";

export default function ReviewsSection() {
  return (
    <section id="review" className="section">
      <Container>
        <SectionTitle
          title="REVIEW CLIENT"
          subtitle="Reviews are rendered using map. Layout stays consistent."
        />
        <ReviewList reviews={reviews} />
      </Container>
    </section>
  );
}
