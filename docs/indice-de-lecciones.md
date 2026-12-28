# Índice de lecciones

`indice-lecciones.json`, privado, en Drive. Formato `linea-de-frances`, versión 1.

Cada lección: `[número, título, segundos, [inicio, fin] de la lectura seguida o null, marcas, [byte inicial, byte final]]`.
Marcas: `[código, inicio, fin]` en segundos desde el comienzo de la lección. `N` número, `S00` título, `S01…` diálogo, `T00` enunciado, `T01…` ejercicio.

## Cómo se calculó (28/12/2026)
1. Salvador tenía las mismas grabaciones separadas por frases. Cada una se localizó en el audio completo con `herramientas/alinear.py`.
2. 2.393 frases: 2.354 con correlación superior a 0,9 y una sola por debajo de 0,6 (lección 91, frase 4), ajustada a mano por los silencios.
3. Los cortes caen en el límite entre tramas del MP3, así que no hay pérdida.

## Particularidades del audio
- Lecciones 1 a 13, salvo la 7: el diálogo suena primero seguido y luego frase a frase. La lectura seguida pertenece a la lección que empieza.
- Lecciones múltiplo de 7: repaso, sin ejercicio.
- Solo está grabado el ejercicio 1.
- Los 3 min 43 s finales del MP3 son silencio.

## Otro curso
La aplicación sirve para cualquier curso con un índice en este formato y su MP3. Si no hay frases sueltas de referencia, habría que cortar por silencios, lo que no se ha probado.
