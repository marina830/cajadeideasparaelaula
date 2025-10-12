// src/services/api.js

// --- Precios por categoría ---
export const PRICES = {
  novedades: 3000,
  secuencias: 4000,
  proyectos: 5000,
  efemerides: 2000,
};

// --- Productos disponibles ---
const PRODUCTS = [
  // Novedades
  { id: "nov-1", title: "Pack Novedades – Septiembre", category: "novedades", price: PRICES.novedades, image: "novedades.jpg", description: "Todo para el mes de la tradición." },
  { id: "nov-2", title: "Pack Novedades – Octubre", category: "novedades", price: PRICES.novedades, image: "novedades.jpg", description: "Selección curada con lo último para el aula." },
  { id: "nov-3", title: "Novedad: Taller Instrumentos Musicales", category: "novedades", price: PRICES.novedades, image: "novedadestallerinstrumentosmusicales.png", description: "Guía de taller para instrumentos musicales." },
  { id: "nov-4", title: "Novedad: Taller Dibujando Juntos", category: "novedades", price: PRICES.novedades, image: "novedadestallerinfantildibujandojuntos.png", description: "Material creativo para dibujo infantil." },

  // Secuencias
  { id: "seq-1", title: "Secuencia: El Universo", category: "secuencias", price: PRICES.secuencias, image: "secuencias.jpg", description: "Actividades y evaluación sobre el universo." },
  { id: "seq-2", title: "Secuencia: Animales", category: "secuencias", price: PRICES.secuencias, image: "secuencias.jpg", description: "Aprendemos sobre los animales y su entorno." },
  { id: "seq-3", title: "Secuencia Plan Lector", category: "secuencias", price: PRICES.secuencias, image: "secuenciaplanlector.png", description: "Actividades del plan lector." },
  { id: "seq-4", title: "Secuencia: Universo", category: "secuencias", price: PRICES.secuencias, image: "secuenciadidacticaeluniverso.png", description: "Exploramos el universo con recursos didácticos." },
  { id: "seq-5", title: "Secuencia: Seres Animales", category: "secuencias", price: PRICES.secuencias, image: "secuenciadidacticalosanimales.png", description: "Trabajamos clasificación y hábitats." },
  { id: "seq-6", title: "Secuencia Vuelta al Cole", category: "secuencias", price: PRICES.secuencias, image: "secuenciavueltaalcole.png", description: "Dinámicas para el regreso a clases." },

  // Proyectos
  { id: "pro-1", title: "Proyecto Huerta Escolar", category: "proyectos", price: PRICES.proyectos, image: "proyectos.jpg", description: "Cultivamos en la escuela paso a paso." },
  { id: "pro-2", title: "Proyecto Feria de Ciencias", category: "proyectos", price: PRICES.proyectos, image: "proyectos.jpg", description: "Ideas para stands y experimentos." },
  { id: "pro-3", title: "Proyecto Matemática 2do Ciclo", category: "proyectos", price: PRICES.proyectos, image: "proyectomatematicasegundociclo.png", description: "Actividades de matemática para segundo ciclo." },
  { id: "pro-4", title: "Proyecto  Geometría", category: "proyectos", price: PRICES.proyectos, image: "proyectolageometria.png", description: "Desarrollo de contenidos de geometría." },

  // Efemérides
  { id: "efe-1", title: "Efemérides Mayo", category: "efemerides", price: PRICES.efemerides, image: "efemerides.jpg", description: "Recursos para los actos de mayo." },
  { id: "efe-2", title: "Efemérides Junio", category: "efemerides", price: PRICES.efemerides, image: "efemerides.jpg", description: "Material editable para las fechas de junio." },
  { id: "efe-3", title: "Efemérides Septiembre", category: "efemerides", price: PRICES.efemerides, image: "efemeridesseptiembre.png", description: "Recursos para las fechas de septiembre." },
  { id: "efe-4", title: "Efemérides Abril", category: "efemerides", price: PRICES.efemerides, image: "efemeridesabril.png", description: "Material editable para los actos de abril." },
  { id: "efe-5", title: "Efemérides Diciembre", category: "efemerides", price: PRICES.efemerides, image: "efemeridesdiciembre.png", description: "Recursos para los eventos de diciembre." },
  { id: "efe-6", title: "Efemérides Marzo", category: "efemerides", price: PRICES.efemerides, image: "efemeridesmarzo.png", description: "Cartelera para marzo." },
];

// --- Utilidad para simular retardo ---
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// --- Obtener productos (filtrados o no) ---
export async function getProducts({ categoryId = null, q = "" } = {}) {
  await delay(400);
  let data = [...PRODUCTS];
  if (categoryId) data = data.filter((p) => p.category === categoryId);
  if (q) {
    const text = q.toLowerCase();
    data = data.filter(
      (p) =>
        p.title.toLowerCase().includes(text) ||
        p.description.toLowerCase().includes(text)
    );
  }
  return data;
}

// --- Obtener producto por id ---
export async function getProductById(id) {
  await delay(300);
  return PRODUCTS.find((p) => p.id === id) || null;
}
