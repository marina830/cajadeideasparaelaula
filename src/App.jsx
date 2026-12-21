import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import Catalogo from "./pages/Catalogo";
import RecursoDetalle from "./pages/RecursoDetalle";
import SobreMi from "./pages/SobreMi";

function NoEncontrado() {
  return (
    <section className="container seccion">
      <h1>Esta página no existe</h1>
      <p className="muted">Puede que el enlace haya cambiado.</p>
      <Link className="btn btn--primario" to="/">Volver al inicio</Link>
    </section>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);

  return (
    <div className="pagina">
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/recursos" element={<Catalogo />} />
          <Route path="/categoria/:categoriaId" element={<Catalogo />} />
          <Route path="/recurso/:recursoId" element={<RecursoDetalle />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
