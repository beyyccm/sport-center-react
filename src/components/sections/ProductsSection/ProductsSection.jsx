import Container from "../../common/Container.jsx";
import SectionTitle from "../../common/SectionTitle.jsx";
import { products } from "../../../data/products.js";
import ProductGrid from "./ProductGrid.jsx";

export default function ProductsSection() {
  return (
    <section className="section">
      <Container>
        <SectionTitle
          title="PURCHASE FROM US"
          subtitle="Product cards are inside a responsive grid."
        />
        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
