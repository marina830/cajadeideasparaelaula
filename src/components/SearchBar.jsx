import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const onSubmit = (e) => {
    e.preventDefault();
    const q = term.trim();
    // si estoy en /categoria/... mantengo; si no, voy a /
    const base = pathname.startsWith("/categoria/") ? pathname : "/";
    navigate(q ? `${base}?q=${encodeURIComponent(q)}` : base);
  };

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
      <input
        type="search"
        placeholder="¿Qué estás buscando?"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        style={{ border: "1px solid #0002", borderRadius: 12, padding: "8px 12px", width: 260 }}
      />
      <button className="btn">Buscar</button>
    </form>
  );
}
