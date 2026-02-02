import Container from "../../common/Container.jsx";
import SectionTitle from "../../common/SectionTitle.jsx";
import { trainers } from "../../../data/trainers.js";
import TrainerGrid from "./TrainerGrid.jsx";

export default function TrainersSection() {
  return (
    <section id="trainer" className="section">
      <Container>
        <SectionTitle
          title="OUR BEST TRAINERS"
          subtitle="Cards are generated from a data file (map)."
        />
        <TrainerGrid trainers={trainers} />
      </Container>
    </section>
  );
}
