# Caja de Ideas para el Aula

Tienda online de materiales didácticos para docentes de primaria: novedades, secuencias, proyectos y efemérides.

**Sitio publicado:** https://marina830.github.io/cajadeideasparaelaula/

Proyecto final del curso de React de Coderhouse.

## Qué se puede hacer

- Ver el catálogo completo o filtrado por categoría.
- Buscar materiales por nombre.
- Ver el detalle de cada material y elegir la cantidad.
- Armar un carrito (sumar, restar, eliminar, vaciar).
- Confirmar la compra con nombre, email y teléfono. La orden se guarda en Firebase y se muestra su número.

## Tecnologías

- React 19 y Vite
- React Router (HashRouter, para que funcione en GitHub Pages)
- Context API para el carrito
- Firebase Firestore (colecciones `productos` y `orders`)
- GitHub Pages para la publicación

## Cómo correrlo en tu computadora

```bash
npm install
npm run dev
```

## Publicación

Cada vez que se aprueba un cambio en `main`, GitHub Actions revisa el código, compila el sitio y lo publica solo en GitHub Pages (`.github/workflows/publicar.yml`). También se puede publicar a mano desde la pestaña **Actions** con **Run workflow**, o con `npm run deploy`.

## Estructura

```
src/
  components/   NavBar, ItemListContainer, ItemDetailContainer, Checkout...
  context/      Carrito (CartContext.jsx y useCart.js)
  services/     Conexión con Firebase y lectura de productos
public/img/     Imágenes de los materiales
```

## Autora

Marina Moreno, docente de primaria en Córdoba, Argentina.
