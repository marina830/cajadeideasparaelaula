import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getProducts } from "../services/products";      // <- Firestore
import { useCart } from "../context/CartContext";        // <- contexto
import ItemList from "./ItemList";

export default function ItemListContainer({ base }) {    // <- quitamos addToCart
  const { addToCart } = useCart();                       // <- del contexto
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const heroCats = useMemo(() => ([
    { id: "novedades", title: "Novedades del mes", image: "novedades.jpg", price: 4000 },
    { id: "secuencias", title: "Secuencias", image: "secuencias.jpg", price: 4000 },
    { id: "proyectos",  title: "Proyectos",  image: "proyectos.jpg",  price: 5000 },
    { id: "efemerides", title: "Efemérides", image: "efemerides.jpg", price: 2000 },
  ]), []);

  useEffect(() => {
    setLoading(true);
    getProducts({ categoryId, q }).then(setItems).finally(() => setLoading(false));
  }, [categoryId, q]);

  return (
    <section className="container ilc">
      {!categoryId && (
        <section className="hero">
          <aside className="hero__left">
            <div className="hero__card hero__card--blue">
              <img src={`${base}img/novedades.jpg`} alt="Novedades" />
              <h3>Novedades del mes</h3>
              <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                <Link className="btn" to="/categoria/novedades">Ver</Link>
                <button className="btn btn--ghost" onClick={() => addToCart(heroCats[0], 1)}>Agregar</button>
              </div>
            </div>
          </aside>

          <div className="hero__grid">
            {heroCats.slice(1).map((c) => (
              <div key={c.id} className="tile" style={{ background: "var(--card)" }}>
                <img src={`${base}img/${c.image}`} alt={c.title} />
                <h4>{c.title}</h4>
                <p className="muted">${c.price.toLocaleString("es-AR")}</p>
                <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                  <Link className="btn" to={`/categoria/${c.id}`}>Ver</Link>
                  <button className="btn btn--ghost" onClick={() => addToCart(c, 1)}>Agregar</button>
                </div>
              </div>
            ))}
          </div>

          <div className="hero__banner">
            BIENVENIDOS DOCENTES, AQUÍ ESTOY PARA AYUDARLES Y ALIVIARLES EL MOMENTO DE PLANIFICAR
          </div>
        </section>
      )}

      <h2 className="ilc__title">
        {categoryId ? `Catálogo: ${categoryId}` : "Catálogo completo"}
        {q && <span className="muted"> — búsqueda: “{q}”</span>}
      </h2>
      <p className="ilc__text">
        {loading ? "Cargando…" : "Seleccioná un material para ver el detalle o agregar al carrito."}
      </p>

      {!loading && <ItemList items={items} base={base} />}   {/* ya no pasamos addToCart */}
    </section>
  );
}

