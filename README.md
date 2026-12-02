# Gabriel Gómez Bastidas · StrengthLab

Programa de cuatro días para Gabriel Gómez Bastidas, con hasta 60 minutos de pesas y 20 minutos de bicicleta al final de cada sesión.

| Día | Enfoque | Primer básico |
| --- | --- | --- |
| 1 · Pierna Anterior | Cuádriceps, aductores, gemelos y abdominales | Sentadilla libre · 4 × 6 a RPE 7 · tempo 3-0-0 |
| 2 · Superior A | Pecho y espalda, con un ejercicio final de bíceps y otro de tríceps | Press banca con serie Bilbo |
| 3 · Pierna Posterior | Isquiotibiales, glúteos, abductores y abdominales | Peso muerto rumano · 3 × 8 a RPE 10 |
| 4 · Superior B | Espalda, bíceps y tríceps, pecho y hombros | Jalón al pecho con agarre amplio |

Superior A abre con una serie Bilbo a RPE 8 en press banca y dos back off de 8–12 repeticiones a RPE 7. Las cargas anteriores aparecen como referencia en las tarjetas de ejercicios. [Método Bilbo](https://bilboteam.com/que-es-el-metodo-bilbo/)

## Abrir en local

Desde la raíz, ejecuta `python3 -m http.server 8000` y abre `http://localhost:8000`.

## Ajustar la pauta

- `published-program.js` contiene la pauta activa. `routine.js` define la pauta base de respaldo.
- «Editar pauta» permite cambiar series, repeticiones, intensidad y videos de los ejercicios existentes.
- El registro de Gabriel Gómez Bastidas se guarda en el navegador y conserva la pauta de cada sesión registrada. En «Progreso» se pueden consultar las cargas del gimnasio, registrar el peso corporal y descargar una copia con ambos historiales. «Reporte» permite exportar el resumen semanal.

Cada ficha incluye una imagen con los músculos principales resaltados y un video de referencia. En «Intercambiar ejercicio» se puede elegir otra variante para esa sesión antes de registrar series. Los archivos y videos se documentan en IMAGES.md.

Toca el RPE pautado en cualquiera de los cuatro días para consultar la escala. La sentadilla libre se pauta a RPE 7 y el press banca a RPE 8 en la serie Bilbo y RPE 7 en los back off. Los demás ejercicios de la pauta activa van a RPE 10. La columna de repeticiones de la sentadilla muestra el tempo 3-0-0, que indica tres segundos de bajada, sin pausa y una subida con intención rápida y control. [Escala RPE basada en repeticiones en reserva](https://doi.org/10.1519/JSC.0000000000001049)

En Pierna Anterior, la aducción en máquina va antes de los gemelos y se pauta en 3 × 10 a RPE 10.

## Panel del entrenador

Abre [Panel de Gabriel](https://renzo-bello.github.io/gabriel-gomez-bastidas-strengthlab/coach.html) desde el registro. En Rutina puedes cambiar el orden, añadir ejercicios de la biblioteca y editar bloques, series, repeticiones, RPE, tempo, videos e indicaciones. El borrador se guarda en el navegador.

Para publicar, usa un token de acceso detallado de GitHub limitado a este repositorio con el permiso **Contents: Read and write**. El panel comprueba la publicación previa y guarda la nueva pauta en `published-program.js`. GitHub Pages la entrega al registro de Gabriel. Cada sesión que ya tiene datos conserva su pauta.

En Seguimiento puedes abrir el respaldo JSON que descarga Gabriel desde Progreso para consultar sus series, cargas y evolución de peso. El panel lee ese respaldo en el navegador.
