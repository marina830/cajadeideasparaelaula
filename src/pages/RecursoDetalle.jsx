import { Link, useParams } from "react-router-dom";
import { categoriaPorId, recursoPorId } from "../data/recursos";

export default function RecursoDetalle() {
  const { recursoId } = useParams();
  const recurso = recursoPorId(recursoId);
  const base = import.meta.env.BASE_URL;

  if (!recurso) {
    return (
      <section className="container seccion">
        <h1>No encontramos este recurso</h1>
        <Link className="btn btn--primario" to="/recursos">Ver todos los recursos</Link>
      </section>
    );
  }

  const categoria = categoriaPorId(recurso.categoria);

  return (
    <section className="container seccion detalle">
      <img className="detalle__img" src={`${base}img/${recurso.imagen}`} alt="" />
      <div>
        <Link className="kicker" to={`/categoria/${recurso.categoria}`}>{categoria?.nombre}</Link>
        <h1>{recurso.titulo}</h1>
        <p className="muted">{recurso.nivel}</p>
        <p className="detalle__resumen">{recurso.resumen}</p>

        {recurso.detalle && (
          <>
            <h2>Qué incluye</h2>
            <ul className="detalle__lista">
              {recurso.detalle.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </>
        )}

        <div className="detalle__acciones">
          {recurso.archivo ? (
            <a className="btn btn--primario" href={`${base}recursos/${recurso.archivo}`} download>
              Descargar gratis (PDF)
            </a>
          ) : (
            <span className="btn btn--desactivado">Muy pronto para descargar</span>
          )}
          {recurso.reel && (
            <a className="btn" href={recurso.reel} target="_blank" rel="noreferrer">Ver el reel</a>
          )}
        </div>

        {recurso.fuentes && (
          <div className="detalle__fuentes">
            <h2>Aval teórico</h2>
            <ul>{recurso.fuentes.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        )}
      </div>
    </section>
  );
}
