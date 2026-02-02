import HeaderSection from "./components/layout/HeaderSection/HeaderSection.jsx";
import HeroSection from "./components/sections/HeroSection/HeroSection.jsx";
import ClassesSection from "./components/sections/ClassesSection/ClassesSection.jsx";
import BmiSection from "./components/sections/BmiSection/BmiSection.jsx";
import TrainersSection from "./components/sections/TrainersSection/TrainersSection.jsx";
import ProductsSection from "./components/sections/ProductsSection/ProductsSection.jsx";
import ReviewsSection from "./components/sections/ReviewsSection/ReviewsSection.jsx";
import ContactSection from "./components/sections/ContactSection/ContactSection.jsx";
import FooterSection from "./components/layout/FooterSection/FooterSection.jsx";

export default function App() {
  return (
    <>
      <HeaderSection />
      <main>
        <HeroSection />
        <ClassesSection />
        <BmiSection />
        <TrainersSection />
        <ProductsSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
