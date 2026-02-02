import Container from "../../common/Container.jsx";
import FooterLinks from "./FooterLinks.jsx";
import HelpLinks from "./HelpLinks.jsx";

export default function FooterSection() {
  return (
    <footer className="footer">
      <Container>
        <div className="footerGrid">
          <div className="footerBrand">
            <div className="badge">SPORT</div>
            <p>
              Sport Center is a demo React refactor for the Kodluyoruz “Reactive” assignment.
            </p>
          </div>
          <FooterLinks />
          <HelpLinks />
        </div>
        <div className="footerBottom">
          © {new Date().getFullYear()} Sport Center. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
