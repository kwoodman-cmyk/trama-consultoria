# TRAMA Consultora · sitio web

Sitio estático de tramaconsultora.com (HTML, CSS y JavaScript, sin compilación).

- `index.html`: textos, servicios y precios. Los mensajes de WhatsApp van en el atributo `data-wa` de cada enlace.
- `estilos.css`: diseño.
- `pagina.js`: animación, demostración y contacto.
- La portada (esfera tejida con el visto bueno) se dibuja en `pagina.js`, sin imágenes.
- `autoconsultoria/`: subpágina AutoconsultorIA, con su propio estilo, lógica (`reglas.js`) y video. En `app.js`, `DESTINO` es la dirección que recibe los contactos; vacía, la página no pide datos personales. Usa rutas absolutas porque se sirve sin barra final.
- `img/` y `fonts/`: imágenes, logos y fuentes de la página actual (Source Serif 4 y Source Sans 3, licencia SIL Open Font License 1.1).
- `assets/`: archivos de la web anterior. **No borrar:** la firma de correo carga sus logos desde `tramaconsultora.com/assets/`.

## Publicación

Proyecto de Vercel `trama-consultora`. Cada cambio que llega a `main` se publica en tramaconsultora.com.

## Web anterior

La página de noviembre de 2026 está en la rama `respaldo-web-noviembre-2026`.
