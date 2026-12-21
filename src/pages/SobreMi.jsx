import { REDES } from "../data/recursos";

export default function SobreMi() {
  const base = import.meta.env.BASE_URL;
  return (
    <section className="container seccion sobre">
      <img src={`${base}img/marina-docente.jpg`} alt="La docente de Aula Encendida" />
      <div>
        <h1>Sobre Aula Encendida</h1>
        <p>
          Soy docente en Córdoba, Argentina. Aula Encendida nació para acompañar a colegas que quieren
          innovar sin miedo: cada semana comparto un reel corto y, acá, el material para llevarlo al aula.
        </p>
        <p>
          Todos los recursos tienen respaldo en documentos oficiales y académicos, y son gratuitos.
          La decisión pedagógica siempre es tuya: vos conocés a tu grupo.
        </p>
        <div className="detalle__acciones">
          <a className="btn btn--primario" href={REDES.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="btn" href={REDES.tiktok} target="_blank" rel="noreferrer">TikTok</a>
        </div>
      </div>
    </section>
  );
}
