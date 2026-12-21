import { REDES } from "../data/recursos";

export default function Footer() {
  return (
    <footer className="pie">
      <div className="container pie__wrap">
        <div>
          <p className="pie__lema">Animate. Innovemos. Perdé el miedo.</p>
          <p className="muted-claro">Contenido para docentes del aula de hoy · Desde Córdoba, Argentina.</p>
        </div>
        <div className="pie__redes">
          <a className="btn btn--claro" href={REDES.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="btn btn--claro" href={REDES.tiktok} target="_blank" rel="noreferrer">TikTok</a>
        </div>
      </div>
      <p className="container pie__legal">Los recursos son gratuitos para usar en el aula, citando a Aula Encendida.</p>
    </footer>
  );
}
