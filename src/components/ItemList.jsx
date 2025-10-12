import ItemCard from "./ItemCard";
import { useCart } from "../context/CartContext";   //  tomamos el carrito del contexto

export default function ItemList({ items, base }) {  //  sacamos addToCart de las props
  const { addToCart } = useCart();                   //  obtenemos la función del contexto

  if (!items.length) return <p className="muted">No se encontraron resultados.</p>;

  return (
    <div className="hero__grid">
      {items.map((p) => (
        <ItemCard
          key={p.id}
          product={p}
          base={base}
          addToCart={addToCart}                      //  se la pasamos a la tarjeta (igual nombre)
        />
      ))}
    </div>
  );
}
