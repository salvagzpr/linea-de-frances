# Decisiones

## 29/12/2026, cuarta versión
- **Se retira el cuaderno escolar.** Salvador: el diseño anterior era más fácil de ver y más agradable; lo que no le gustaba era el tren. Letra manuscrita y pauta de fondo restaban claridad.
- **Se recupera la segunda versión** (commit 34e2ffd): letra Jost, azul esmalte, rojo, círculos y recuadros. Se quitan raíl, vagón, azulejo, billetes y las palabras del metro.
- **Idea visual:** placa de calle de París (azul con marco verde) sobre fachada de piedra. Conserva lo que le gustaba y sigue siendo francés.
- **Lectura seguida:** en lugar del vagón, los números se llenan. Sigue siendo orientativo.
- El icono con el mapa se mantiene: de él no ha dicho nada en contra.
- `escolar.woff2` y su licencia ya no se usan; quedan en el repositorio hasta la próxima limpieza.

## 28/12/2026, tercera versión
- **Nombre «Francés»**, petición de Salvador (nota 24 de `notas-aplicaciones`). No se renombra el repositorio: cambiaría la dirección y obligaría a cargar otra vez los audios.
- **Fuera el metro**, petición de Salvador (nota 25): no le gustan el tren, la línea ni las estaciones. El icono parecía un lobo. Sustituye a la idea visual de la primera versión.
- **Idea visual, propuesta de Claude:** cuaderno escolar francés. Pauta Seyès, margen rojo, letra de escuela (Playwrite France Moderne, OFL), círculos y vistos buenos en rojo. De noche, pizarra.
- **Icono:** contorno de Francia con los colores de la bandera, dos de sus propuestas en una. Contorno de Natural Earth, de dominio público.
- **Vocabulario con el motor de Idiomas:** misma hoja y mismo script, sin copiarlos. Se lee la pestaña «Français» y se busca y guarda con el script que ya usa el widget.
- **Logo por pasos** (`logo.js`): evita desinstalar. Motivo y método, en `ops/docs/normas/logo-sin-reinstalar.md`.

## 28/12/2026
- **Mismo funcionamiento en todas las lecciones:** Salvador avisa de que las opciones cambiaban de una a otra. La causa es el propio audio, que solo en las primeras trae dos lecturas del diálogo. Se retiran las pestañas y la parada «Seguido», y manda la lectura seguida.
- **El ejercicio solo suena si se elige**, o con «Seguir» desde una frase: petición de Salvador.
- **Qué es y para qué:** petición de Salvador. Tener el móvil junto al libro, cambiar rápido de audio y hacer los ejercicios.
- **Idea visual:** el metro de París. Cada semana es una línea, cada lección una parada y cada frase, una estación del trayecto. Placa esmaltada, azulejo biselado y billetes para cargar los archivos.
- **Aplicación propia en GitHub Pages:** Salvador pide que en Claude quede lo mínimo. Sustituye a la primera versión, que era una página en Claude con los audios dentro.
- **Audio fuera del repositorio:** tiene derechos de autor y Pages exige que el repositorio sea público.
- **Se carga el MP3 original y no un paquete nuevo:** ya estaba en Drive, y el conector de Drive no admite subidas de más de unos 7 MB.
- **Títulos y marcas, en el índice privado:** así el repositorio no tiene contenido del curso.

## Descartado
- **Apps Script que sirva los audios:** exigiría conexión siempre y sería más lento que guardarlos en el móvil.
- **Audios en un repositorio privado:** una página pública no puede leerlos sin una clave.
- **Cortar por silencios:** habría asignado la lectura seguida a la lección anterior.
