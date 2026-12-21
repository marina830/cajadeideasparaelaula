# Archivos editables de los recursos

Cada carpeta tiene el HTML de una guía. Para regenerar el PDF (las fuentes Inter y Source Serif 4 están en `node_modules/@fontsource`; copiá los `.woff2` que nombra el HTML a la misma carpeta):

    google-chrome --headless=new --no-pdf-header-footer --virtual-time-budget=5000 --print-to-pdf=guia.pdf guia.html

Después copiá el PDF a `public/recursos/`.
