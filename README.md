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

## Aula Encendida: cómo sumar un recurso

1. Poné el PDF en `public/recursos/` y la imagen en `public/img/`.
2. Abrí `src/data/recursos.js`, copiá un bloque de la lista `RECURSOS` y cambiá los datos.
3. Probalo con `npm run dev` y publicalo con `npm run deploy`.

El catálogo ya no usa Firebase: todo está en ese archivo, así que no hay que pagar ni configurar nada.
