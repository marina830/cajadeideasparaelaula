import { Link } from "react-router-dom";
import { CATEGORIAS, RECURSOS, REDES, buscarRecursos } from "../data/recursos";
import ItemList from "../components/ItemList";

export default function Inicio() {
  const base = import.meta.env.BASE_URL;
  const destacado = RECURSOS.find((r) => r.destacado);
  const ultimos = buscarRecursos().filter((r) => r.archivo && r.id !== destacado?.id).slice(0, 3);

  return (
    <>
      <section className="portada">
        <div className="container portada__wrap">
          <div>
            <p className="portada__kicker">Recursos gratuitos para docentes</p>
            <h1>
              Animate. Innovemos.<br />
              <span className="resaltado">Perdé el miedo.</span>
            </h1>
            <p className="portada__texto">
              Acá encontrás el material de cada reel de <b>@aulaencendida</b>, listo para descargar y llevar
              al aula: guías, fichas, secuencias y proyectos pensados para el aula de hoy.
            </p>
            <div className="portada__acciones">
              <Link className="btn btn--primario" to="/recursos">Ver los recursos</Link>
              <a className="btn btn--claro" href={REDES.instagram} target="_blank" rel="noreferrer">Seguime en Instagram</a>
            </div>
          </div>
          <img className="portada__foto" src={`${base}img/marina-docente.jpg`} alt="La docente de Aula Encendida" />
        </div>
      </section>

      {destacado && (
        <section className="container seccion">
          <p className="kicker">Del último reel</p>
          <Link to={`/recurso/${destacado.id}`} className="destacado">
            <img src={`${base}img/${destacado.imagen}`} alt="" />
            <div>
              <h2>{destacado.titulo}</h2>
              <p>{destacado.resumen}</p>
              <span className="btn btn--primario">Descargar gratis</span>
            </div>
          </Link>
        </section>
      )}

      <section className="container seccion">
        <h2>Explorá por tema</h2>
        <div className="categorias">
          {CATEGORIAS.map((c) => (
            <Link key={c.id} to={`/categoria/${c.id}`} className="categoria">
              <img src={`${base}img/${c.imagen}`} alt="" loading="lazy" />
              <span>{c.nombre}</span>
            </Link>
          ))}
        </div>
      </section>

      {ultimos.length > 0 && (
        <section className="container seccion">
          <h2>Últimos recursos</h2>
          <ItemList recursos={ultimos} />
        </section>
      )}
    </>
  );
}
