import { NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";
import SearchBar from "./SearchBar";

export default function NavBar({ onToggleCart, cartCount }) {
  return (
    <header className="nav">
      <div className="container nav__wrap">
        <div className="brand">
          <span className="logo">{`{ }`}</span>
          <strong>Caja de Ideas para el Aula</strong>
        </div>

        <nav className="nav__links" style={{ alignItems: "center" }}>
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/categoria/novedades">Novedades</NavLink>
          <NavLink to="/categoria/secuencias">Secuencias</NavLink>
          <NavLink to="/categoria/proyectos">Proyectos</NavLink>
          <NavLink to="/categoria/efemerides">Efemérides</NavLink>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <SearchBar />
          <CartWidget count={cartCount} onToggle={onToggleCart} />
        </div>
      </div>
    </header>
  );
}
