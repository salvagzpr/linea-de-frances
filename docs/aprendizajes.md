# Aprendizajes

- El conector de Drive no descarga archivos de más de 10 MB ni sube los de más de unos 7 MB. Tampoco mueve los que no ha creado: se hace en Chrome.
- Un MP3 de caudal variable sin cabecera Xing engaña al navegador al saltar. Se resuelve convirtiendo la lección a WAV.
- `decodeAudioData` vacía el búfer que recibe: se le pasa una copia (`slice(0)`).
- Las posiciones del índice salen de las cabeceras de trama del MP3, no de multiplicar segundos por caudal.
