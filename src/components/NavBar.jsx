import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import SearchBar from "./SearchBar";
import { CATEGORIAS } from "../data/recursos";

export default function NavBar() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="nav">
      <div className="container nav__wrap">
        <Link to="/" className="marca" onClick={cerrar}>
          <span className="marca__foco" aria-hidden="true">💡</span>
          <span>Aula <b>Encendida</b></span>
        </Link>

        <button className="nav__menu" aria-label="Abrir menú" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>
          ☰
        </button>

        <nav className={`nav__links ${abierto ? "nav__links--abierto" : ""}`}>
          <NavLink to="/recursos" onClick={cerrar}>Todos los recursos</NavLink>
          {CATEGORIAS.map((c) => (
            <NavLink key={c.id} to={`/categoria/${c.id}`} onClick={cerrar}>{c.nombre}</NavLink>
          ))}
          <NavLink to="/sobre-mi" onClick={cerrar}>Sobre mí</NavLink>
        </nav>

        <SearchBar />
      </div>
    </header>
  );
}
