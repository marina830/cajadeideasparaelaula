// Catálogo de recursos de Aula Encendida.
// Para sumar un recurso: copiá un bloque, cambiá los datos y poné el PDF en public/recursos/
// y la imagen en public/img/. No hace falta Firebase ni ninguna base de datos.
//
// Campos:
//   id         texto corto sin espacios (va en la dirección: /recurso/<id>)
//   titulo     nombre del recurso
//   categoria  uno de los id de CATEGORIAS (abajo)
//   nivel      "Inicial", "Primario", "Secundario" o "Todos los niveles"
//   resumen    una o dos oraciones
//   detalle    lista de puntos que incluye el recurso
//   imagen     archivo dentro de public/img/
//   archivo    PDF dentro de public/recursos/ (null = "muy pronto")
//   reel       enlace al reel en Instagram (opcional)
//   fecha      "AAAA-MM-DD", para ordenar de más nuevo a más viejo
//   fuentes    aval teórico (opcional)

export const CATEGORIAS = [
  { id: "reels", nombre: "Del reel al aula", descripcion: "El material de cada video, listo para usar.", imagen: "reels/ia-sin-miedo-01-red.jpg" },
  { id: "secuencias", nombre: "Secuencias", descripcion: "Secuencias didácticas paso a paso.", imagen: "secuencias.jpg" },
  { id: "proyectos", nombre: "Proyectos", descripcion: "Proyectos para trabajar con todo el grupo.", imagen: "proyectos.jpg" },
  { id: "efemerides", nombre: "Efemérides", descripcion: "Fechas del calendario escolar, mes a mes.", imagen: "efemerides.jpg" },
  { id: "talleres", nombre: "Talleres", descripcion: "Talleres y propuestas nuevas.", imagen: "novedades.jpg" },
];

export const RECURSOS = [
  {
    id: "ia-sin-miedo-01",
    titulo: "IA sin miedo N.º 1: Leer con criterio lo que dice la IA",
    categoria: "reels",
    nivel: "Todos los niveles",
    resumen:
      "Ficha pedagógica para interpretar los resultados de una plataforma de IA sin delegar en ella el juicio pedagógico.",
    detalle: [
      "Conceptos clave: sistema de IA, IA generativa, “alucinación” y supervisión humana.",
      "Tres preguntas para evaluar un resultado antes de confiar en él.",
      "Un caso para analizar: el diagnóstico de “baja comprensión”.",
      "Propuesta para el aula: “Verificar antes de creer” (2.º ciclo y secundaria).",
      "Registro docente y preguntas para el intercambio entre colegas.",
    ],
    imagen: "reels/ia-sin-miedo-01.jpg",
    archivo: "ia-sin-miedo-01-guia.pdf",
    reel: "https://www.instagram.com/aulaencendida/",
    fecha: "2026-12-21",
    destacado: true,
    fuentes: [
      "Gobierno de Córdoba (2025). Guía TecnoPresente para docentes: Inteligencia artificial en la escuela.",
      "OCDE (2024). Definición actualizada de sistema de IA.",
      "UNESCO (2024). Guía para el uso de IA generativa en educación e investigación.",
    ],
  },

  // Recursos que ya estaban en la Caja de Ideas. Faltan sus PDF: cuando estén, completá "archivo".
  { id: "secuencia-vuelta-al-cole", titulo: "Secuencia: Vuelta al cole", categoria: "secuencias", nivel: "Primario", resumen: "Propuestas para los primeros días de clase.", imagen: "secuenciavueltaalcole.png", archivo: null, fecha: "2025-11-01" },
  { id: "secuencia-plan-lector", titulo: "Secuencia: Plan lector", categoria: "secuencias", nivel: "Primario", resumen: "Una secuencia para acompañar la lectura en el aula.", imagen: "secuenciaplanlector.png", archivo: null, fecha: "2025-11-01" },
  { id: "secuencia-el-universo", titulo: "Secuencia didáctica: El universo", categoria: "secuencias", nivel: "Primario", resumen: "Para explorar el sistema solar y el universo.", imagen: "secuenciadidacticaeluniverso.png", archivo: null, fecha: "2025-11-01" },
  { id: "secuencia-los-animales", titulo: "Secuencia didáctica: Los animales", categoria: "secuencias", nivel: "Primario", resumen: "Para conocer y clasificar animales.", imagen: "secuenciadidacticalosanimales.png", archivo: null, fecha: "2025-11-01" },
  { id: "proyecto-la-geometria", titulo: "Proyecto: La geometría", categoria: "proyectos", nivel: "Primario", resumen: "Un proyecto para trabajar figuras y cuerpos geométricos.", imagen: "proyectolageometria.png", archivo: null, fecha: "2025-11-01" },
  { id: "proyecto-matematica-segundo-ciclo", titulo: "Proyecto: Matemática en segundo ciclo", categoria: "proyectos", nivel: "Primario", resumen: "Propuestas de matemática para segundo ciclo.", imagen: "proyectomatematicaensegundociclo.png", archivo: null, fecha: "2025-11-01" },
  { id: "efemerides-marzo", titulo: "Efemérides de marzo", categoria: "efemerides", nivel: "Todos los niveles", resumen: "Las fechas de marzo para trabajar en el aula.", imagen: "efemeridesmarzo.png", archivo: null, fecha: "2025-11-01" },
  { id: "efemerides-abril", titulo: "Efemérides de abril", categoria: "efemerides", nivel: "Todos los niveles", resumen: "Las fechas de abril para trabajar en el aula.", imagen: "efemeridesabril.png", archivo: null, fecha: "2025-11-01" },
  { id: "efemerides-septiembre", titulo: "Efemérides de septiembre", categoria: "efemerides", nivel: "Todos los niveles", resumen: "Las fechas de septiembre para trabajar en el aula.", imagen: "efemeridesseptiembre.png", archivo: null, fecha: "2025-11-01" },
  { id: "efemerides-diciembre", titulo: "Efemérides de diciembre", categoria: "efemerides", nivel: "Todos los niveles", resumen: "Las fechas de diciembre para trabajar en el aula.", imagen: "efemeridesdiciembre.png", archivo: null, fecha: "2025-11-01" },
  { id: "taller-instrumentos-musicales", titulo: "Taller de instrumentos musicales", categoria: "talleres", nivel: "Inicial", resumen: "Construimos instrumentos con materiales reciclados.", imagen: "novedadestallerdeinstrumentosmusicales.png", archivo: null, fecha: "2025-11-01" },
  { id: "taller-dibujando-juntos", titulo: "Taller infantil: Dibujando juntos", categoria: "talleres", nivel: "Inicial", resumen: "Un taller para crear y dibujar en grupo.", imagen: "novedadestallerinfantildibujandojuntos.png", archivo: null, fecha: "2025-11-01" },
];

export const REDES = {
  instagram: "https://www.instagram.com/aulaencendida/",
  tiktok: "https://www.tiktok.com/@aulaencendida",
};

const normalizar = (t) => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function buscarRecursos({ categoria, q } = {}) {
  let lista = [...RECURSOS].sort((a, b) => b.fecha.localeCompare(a.fecha));
  if (categoria) lista = lista.filter((r) => r.categoria === categoria);
  if (q && q.trim()) {
    const s = normalizar(q);
    lista = lista.filter((r) => normalizar(`${r.titulo} ${r.resumen} ${r.nivel}`).includes(s));
  }
  return lista;
}

export const recursoPorId = (id) => RECURSOS.find((r) => r.id === id) || null;
export const categoriaPorId = (id) => CATEGORIAS.find((c) => c.id === id) || null;
