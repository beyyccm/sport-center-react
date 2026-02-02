import Button from "../../common/Button.jsx";

export default function ProductCard({ product }) {
  return (
    <div className="card productCard">
      <img src={product.img} alt={product.title} className="productImg" />
      <h3 style={{ margin: "12px 0 6px" }}>{product.title}</h3>
      <div style={{ color: "var(--muted)" }}>
        <del>${product.oldPrice.toFixed(2)}</del> &nbsp; <strong>${product.price.toFixed(2)}</strong>
      </div>
      <div style={{ marginTop: 12 }}>
        <Button variant="primary" onClick={() => alert("Added to cart (demo)")}>
          Add To Cart
        </Button>
      </div>
    </div>
  );
}
