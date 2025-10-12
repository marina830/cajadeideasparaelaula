import { useState } from "react";
import ItemCount from "./ItemCount";

export default function ItemDetail({ product, base, onAdd }) {
  const [qty, setQty] = useState(1);
  const img = `${base}img/${product.image}`;

  return (
    <section className="container ilc">
      <div className="card" style={{ padding: 18 }}>
        <div className="hero__grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <img
            src={img}
            alt={product.title}
            style={{ width: "100%", height: 320, objectFit: "cover", borderRadius: 16 }}
          />
          <div>
            <h2 className="ilc__title">{product.title}</h2>
            <p className="ilc__text">{product.description}</p>
            <h3 style={{ marginTop: 10 }}>${product.price.toLocaleString("es-AR")}</h3>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 10 }}>
              <ItemCount value={qty} onChange={setQty} />
              <button className="btn btn--primary" onClick={() => onAdd(product, qty)}>
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
