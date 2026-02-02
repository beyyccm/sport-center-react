import Container from "../../common/Container.jsx";
import HeroText from "./HeroText.jsx";
import HeroButtons from "./HeroButtons.jsx";
import HeroStats from "./HeroStats.jsx";

export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <Container>
        <div className="heroGrid">
          <div>
            <HeroText />
            <HeroButtons />
          </div>
          <div className="heroImage card">
            <img
              src="https://picsum.photos/seed/hero/1000/700"
              alt="Sport Center"
              style={{ borderRadius: 14 }}
            />
          </div>
        </div>
        <HeroStats />
      </Container>
    </section>
  );
}
