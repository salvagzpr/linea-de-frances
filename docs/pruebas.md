# Pruebas

## Automática
`node herramientas/prueba.js` con Playwright, la carpeta servida en `127.0.0.1:8124` y los dos archivos en `privado/` (`curso.mp3` e `indice-lecciones.json`; esa carpeta no se sube).
`node herramientas/prueba-modos.js`, igual, para la lectura seguida y los cuatro modos.
La primera comprueba la carga, los errores de archivo, el salto de lección y de frase, que las 2.393 marcas empiecen y acaben en silencio y el uso sin conexión.

`python3 herramientas/prueba-vocabulario.py carpeta_audio carpeta_capturas`: vocabulario con hoja y diccionario simulados, reproductor, enlace y logo por pasos. Admite un audio de muestra.

## A mano, en el móvil
1. Cargar los dos archivos desde Drive.
2. Cambiar de lección y de frase; probar los cuatro modos.
3. Bloquear la pantalla durante la reproducción.
4. Abrir en modo avión.

## Resultados
- 28/12/2026, automática en Chromium a tamaño de móvil: correcta, con el MP3 real.
- 28/12/2026, segunda versión: automática correcta, con los cuatro modos, repasos, encadenado y uso sin conexión.
- Móvil de Salvador: primera versión, correcta.
- 28/12/2026, tercera versión: correcta con un audio de muestra y la hoja simulada. Falta el móvil.
