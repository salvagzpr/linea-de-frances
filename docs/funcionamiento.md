# Funcionamiento

| Archivo | Función |
|---|---|
| `index.html` | Estructura: carga, reproductor, lecciones y vocabulario |
| `estilo.css` | Aspecto, claro y oscuro |
| `datos.js` | Índice y audio en IndexedDB; recorte y conversión |
| `app.js` | Reproductor, modos, lista de lecciones y teclado |
| `vocabulario.js` | Apartado Vocabulario y cambio de apartado. Ver `vocabulario.md` |
| `logo.js`, `logo-*` | Cambio de logo por pasos |
| `sw.js`, `manifest.webmanifest` | Instalación y uso sin conexión |
| `herramientas/` | Alineación de frases y prueba automática |

## Carga (una vez por dispositivo)
1. Se eligen el índice y el MP3, juntos o por separado. En el móvil, el selector de archivos muestra Drive.
2. Se comprueba el tamaño exacto del MP3 y se guardan 100 trozos en IndexedDB. Nada sale del dispositivo.

## Reproducción
- Al abrir una lección, su trozo se descodifica y pasa a WAV mono de 32 kHz. Motivo: el MP3 es de caudal variable y saltar dentro de él no es exacto.
- Se precarga la lección siguiente y se conservan unas cuatro en memoria.

## Dos estados
- **Lectura seguida** (`S.seg`), siempre al abrir una lección: el diálogo de principio a fin y se detiene. En las lecciones 1 a 6 y 8 a 13 es la lectura de corrido que trae el audio; en las demás, título y frases seguidas (`finSeg`). Los números se llenan en proporción al tiempo, de modo orientativo.
- **Parte elegida** (`S.i`), al tocar un número: título, frase o ejercicio. La barra y el tiempo se refieren solo a esa parte.

## Al acabar la parte elegida
- **Seguir** (`sigue`): continúa la grabación hasta el final de la lección.
- **Repetir** (`repite`): bucle con 0,7 s de separación.
- **Pausar** (`espera`): se para; reproducir pasa a la siguiente.
- **Tu turno** (`hueco`): silencio de 1,4 veces la parte más 0,8 s, según la velocidad, y pasa a la siguiente.
- El enunciado del ejercicio pasa siempre a su primera frase.

## Progreso
En localStorage, clave `frances`: lección, modo, velocidad y terminadas. No se sincroniza entre dispositivos.
