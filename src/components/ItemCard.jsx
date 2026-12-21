import { Link } from "react-router-dom";
import { categoriaPorId } from "../data/recursos";

export default function ItemCard({ recurso }) {
  const base = import.meta.env.BASE_URL;
  const categoria = categoriaPorId(recurso.categoria);
  return (
    <Link to={`/recurso/${recurso.id}`} className="tarjeta">
      <div className="tarjeta__img">
        <img src={`${base}img/${recurso.imagen}`} alt="" loading="lazy" />
        {!recurso.archivo && <span className="etiqueta etiqueta--pronto">Muy pronto</span>}
        {recurso.archivo && <span className="etiqueta">Gratis</span>}
      </div>
      <div className="tarjeta__cuerpo">
        <span className="tarjeta__cat">{categoria?.nombre} · {recurso.nivel}</span>
        <h3>{recurso.titulo}</h3>
        <p className="muted">{recurso.resumen}</p>
      </div>
    </Link>
  );
}
