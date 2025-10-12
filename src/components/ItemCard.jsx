import { Link } from "react-router-dom";

export default function ItemCard({ product, base, addToCart }) {
  const img = `${base}img/${product.image}`;
  return (
    <div className="tile" style={{ background: "var(--card)" }}>
      <img src={img} alt={product.title} />
      <h4>{product.title}</h4>
      <p className="muted">${product.price.toLocaleString("es-AR")}</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <Link className="btn btn--ghost" to={`/item/${product.id}`}>Detalle</Link>
        // dentro de ItemCard
<button className="btn btn--ghost" onClick={() => addToCart(product, 1)}>
  Agregar
</button>

      </div>
    </div>
  );
}
