import Container from "../../common/Container.jsx";
import SectionTitle from "../../common/SectionTitle.jsx";
import ContactInfo from "./ContactInfo.jsx";
import ContactForm from "./ContactForm.jsx";

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <Container>
        <SectionTitle
          title="CONTACT US"
          subtitle="This section includes info + form as separate components."
        />
        <div className="grid contactGrid">
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
