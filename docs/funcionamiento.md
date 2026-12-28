# Funcionamiento

| Archivo | Función |
|---|---|
| `index.html` | Estructura: placa, taquilla (carga), reproductor y plano |
| `estilo.css` | Aspecto, claro y oscuro |
| `datos.js` | Índice y audio en IndexedDB; recorte y conversión |
| `app.js` | Reproductor, modos, plano y teclado |
| `sw.js`, `manifest.webmanifest` | Instalación y uso sin conexión |
| `herramientas/` | Alineación de frases y prueba automática |

## Carga (una vez por dispositivo)
1. Se eligen el índice y el MP3, juntos o por separado. En el móvil, el selector de archivos muestra Drive.
2. Se comprueba el tamaño exacto del MP3 y se guardan 100 trozos en IndexedDB. Nada sale del dispositivo.

## Reproducción
- Al abrir una lección, su trozo se descodifica y pasa a WAV mono de 32 kHz. Motivo: el MP3 es de caudal variable y saltar dentro de él no es exacto.
- Se precarga la lección siguiente y se conservan unas cuatro en memoria.
- `stops` es la lista de paradas: lectura seguida (si existe), título, frases, enunciado y ejercicio.

## Modos
- **Seguir:** la grabación tal cual.
- **Hueco:** silencio de 1,4 veces la frase más 0,8 s, según la velocidad.
- **Esperar:** se para y sigue al pulsar reproducir.
- **Repetir:** bucle con 0,7 s de separación.

## Progreso
En localStorage, clave `frances`: lección, frase, modo, velocidad y terminadas. No se sincroniza entre dispositivos.
