# Francés

> Normas comunes de los proyectos personales: leer antes el CLAUDE.md de salvagzpr/ops (privado). Si hay conflicto, prevalecen las de este archivo.

Antes «Línea de francés»: el repositorio, la dirección y la carpeta de Drive conservan ese nombre. Dos apartados separados: Libro y Vocabulario.

Libro: reproductor para estudiar con el libro de francés al lado: 100 lecciones, salto inmediato entre frases y modos para repetir y hacer el ejercicio.

- Publicado en: https://salvagzpr.github.io/linea-de-frances/
- Datos: carpeta privada de Drive «Aplicaciones personales / Línea de francés» (índice y MP3)
- Visibilidad: público, porque GitHub Pages lo necesita

## Normas propias
- **Nunca subir aquí el audio, el índice ni textos del curso:** son de terceros y el repositorio es público.
- El índice guarda posiciones en bytes: solo vale para ese MP3 exacto. Si cambia uno, hay que rehacer el otro.
- Al publicar, subir `?v=` en `index.html`, `manifest.webmanifest` y `sw.js`, y la constante `V` de `sw.js`.
- **Nunca escribir aquí la dirección del script ni la de la hoja de Idiomas:** llegan con el enlace personal y se guardan en el dispositivo (`frances-voc-enlace`).
- El vocabulario usa el script y la hoja de `widget-vocabulario` (privado) sin cambiarlos: cualquier cambio de motor se hace allí.
- No cambiar los nombres de IndexedDB (`linea-de-frances`: `meta`, `audio`) ni la clave `frances` de localStorage: se perderían los audios cargados y el progreso.
- Tras cada cambio medianamente significativo, actualizar los `.md` afectados y subirlos en el mismo turno, sin esperar a que se pida.
- Un tema por archivo, menos de 200 líneas y a ser posible menos de 80. Todo `.md` nuevo se añade a este índice.

## Índice
- `docs/pendientes.md`: punto de retorno. Leerlo primero.
- `docs/funcionamiento.md`: qué hace y cómo está hecho.
- `docs/vocabulario.md`: apartado Vocabulario y su conexión con Idiomas.
- `docs/indice-de-lecciones.md`: formato del índice y cómo se calculó.
- `docs/decisiones.md`: decisiones y descartes, con su motivo.
- `docs/aprendizajes.md`: errores resueltos, límites y trucos.
- `docs/pruebas.md`: cómo probar antes de publicar.
- `NOVEDADES.md`: versiones, en lenguaje de uso.
