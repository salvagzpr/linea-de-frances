# Vocabulario

Petición de Salvador (28/12/2026): un apartado separado del libro, con el mismo motor y la misma hoja que Idiomas, para apuntar algo al momento y encontrarlo después allí.

- **Leer:** pestaña «Français» de la hoja, por la consulta CSV de Google. Copia en `frances-voc`; una respuesta vacía o recortada no la sustituye.
- **Buscar:** primero en lo guardado; si no está, `doGet` del script (Wiktionary francés y traducción al español).
- **Guardar:** `doPost`. Solo admite palabras que existan en el diccionario, con un tope de 50 al día. Aquí se muestra el motivo si la rechaza.
- **Sin conexión:** la palabra queda en `frances-voc-cola` y se envía sola.
- **Oír:** voz francesa del propio móvil.

## Conexión
Enlace personal `#enlace=script|hoja`, codificado. No está en el repositorio. Se pasa de un dispositivo a otro con el código QR.

## Límites
- Se busca en francés, no desde el español: es lo que hace el motor de Idiomas.
- El widget de Idiomas elige palabras cada seis horas: una recién guardada se encuentra buscándola, pero tarda en salir sola.
