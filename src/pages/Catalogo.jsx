import { Link, useParams, useSearchParams } from "react-router-dom";
import { buscarRecursos, categoriaPorId } from "../data/recursos";
import ItemList from "../components/ItemList";

export default function Catalogo() {
  const { categoriaId } = useParams();
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const categoria = categoriaId ? categoriaPorId(categoriaId) : null;
  const recursos = buscarRecursos({ categoria: categoriaId, q });

  return (
    <section className="container seccion">
      <h1>{categoria ? categoria.nombre : "Todos los recursos"}</h1>
      <p className="muted">
        {categoria ? categoria.descripcion : "Material gratuito para descargar y usar en el aula."}
        {q && <> Búsqueda: “{q}”. <Link to={categoriaId ? `/categoria/${categoriaId}` : "/recursos"}>Ver todo</Link></>}
      </p>
      <ItemList recursos={recursos} />
    </section>
  );
}
