import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/products";
import { useCart } from "../context/CartContext";
import ItemDetail from "./ItemDetail";

export default function ItemDetailContainer({ base }) {
  const { addToCart } = useCart();
  const { itemId } = useParams();
  const [prod, setProd] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductById(itemId).then(setProd).finally(() => setLoading(false));
  }, [itemId]);

  if (loading) return <section className="container ilc"><p className="muted">Cargando…</p></section>;
  if (!prod) return (
    <section className="container ilc">
      <p className="muted">No se encontró el producto.</p>
      <Link className="btn" to="/">Volver</Link>
    </section>
  );

  return <ItemDetail product={prod} base={base} onAdd={addToCart} />;
}
