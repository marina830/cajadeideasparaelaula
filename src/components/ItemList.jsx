import ItemCard from "./ItemCard";

export default function ItemList({ recursos }) {
  if (!recursos.length) return <p className="muted">No encontramos recursos con esa búsqueda.</p>;
  return (
    <div className="grilla">
      {recursos.map((r) => <ItemCard key={r.id} recurso={r} />)}
    </div>
  );
}
