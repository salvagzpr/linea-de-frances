# Pruebas

## Automática
`node herramientas/prueba.js` con Playwright, la carpeta servida en `127.0.0.1:8124` y los dos archivos en `privado/` (`curso.mp3` e `indice-lecciones.json`; esa carpeta no se sube).
Comprueba la carga, los errores de archivo, el salto de lección y de frase, que las 2.393 marcas empiecen y acaben en silencio y el uso sin conexión.

## A mano, en el móvil
1. Cargar los dos archivos desde Drive.
2. Cambiar de lección y de frase; probar los cuatro modos.
3. Bloquear la pantalla durante la reproducción.
4. Abrir en modo avión.

## Resultados
- 28/12/2026, automática en Chromium a tamaño de móvil: correcta, con el MP3 real.
- Móvil de Salvador: sin probar.
