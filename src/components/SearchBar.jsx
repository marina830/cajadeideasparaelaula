import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [termino, setTermino] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const buscar = (e) => {
    e.preventDefault();
    const q = termino.trim();
    const destino = pathname.startsWith("/categoria/") ? pathname : "/recursos";
    navigate(q ? `${destino}?q=${encodeURIComponent(q)}` : destino);
  };

  return (
    <form className="buscador" onSubmit={buscar} role="search">
      <input
        type="search"
        placeholder="Buscar…"
        aria-label="Buscar un recurso"
        value={termino}
        onChange={(e) => setTermino(e.target.value)}
      />
      <button className="btn" type="submit">Buscar</button>
    </form>
  );
}
