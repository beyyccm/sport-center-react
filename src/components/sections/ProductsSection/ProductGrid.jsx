import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products }) {
  return (
    <div className="grid productGrid">
      {products.map((p) => (
        <ProductCard key={p.title} product={p} />
      ))}
    </div>
  );
}
