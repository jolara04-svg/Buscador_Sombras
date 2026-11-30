# Cambios aceptados tras las revisiones técnicas

## Pedro y Rodrigo

- **Arranque y diagnóstico.** El README explica cómo iniciar backend y Expo, comprobar el servidor y configurar la URL en móvil físico. El buscador y el visor 3D web muestran la URL del backend cuando hay un fallo. Las consultas de aparcamiento usan la configuración común y el backend admite un puerto configurable.
- **Aparcamiento.** La API devuelve `probabilidad: null` y los mapas web y móvil muestran «Sin datos de ocupación». El servidor rechaza IDs que no corresponden a un aparcamiento conocido. El POST válido sigue registrando solicitudes.
- **Ruta con sombra.** Se documentó y repitió un caso del campus con el módulo nativo. El README explica la cobertura y el papel del selector de vegetación.
- **Limpieza.** Se retiraron Explore, Docs y el mapa de pruebas de la navegación principal. Se eliminó el volcado de la matriz de 256 × 256 del shader en cada llamada.

La portabilidad del módulo nativo, la ampliación de cobertura y la validación del arranque en un segundo equipo quedan pendientes. La guía recoge los requisitos del entorno usado para repetir el caso del campus.

| Propuesta de la revisión | Estado y evidencia |
|---|---|
| Actualizar funcionalidades, arranque y pruebas del README | Aplicada en `README.md`. Incluye arranque con y sin addon, comprobaciones del backend y enlaces a la documentación existente. |
| Explicar los fallos de búsqueda y capas 3D | Aplicada en `mobile-app/src/app/index.tsx` y `ShadowMap.web.tsx`. El buscador distingue el error HTTP de otros fallos y evita mostrar resultados de peticiones antiguas. |
| Configurar el puerto y hacer portable el addon | Parcial. `backend/server.js` admite `PORT` y el README recoge la configuración nativa. La portabilidad a otros entornos sigue pendiente. |
| Mejorar la fiabilidad de aparcamientos | Aplicada la validación de IDs y el estado de ocupación desconocida. Las peticiones del mapa usan la URL común. Se unificaron las dos cargas de aparcamientos y se cancelan al cambiar la consulta. El POST conserva el contador de solicitudes. Caducidad, límites de peticiones, autenticación y cambios en persistencia quedan aplazados. |
| Demostrar una alternativa con sombra y explicar la cobertura | Aplicada como evidencia y documentación. Se repitió el diagnóstico del campus, se documentó la cobertura y se aclaró el alcance del selector de vegetación. La ampliación de cobertura queda pendiente. |
| Quitar restos de Expo, reducir los logs y limpiar lint | Aplicada en la navegación principal y en el volcado de la matriz del shader. Se eliminaron los tres errores de lint de la comprobación local al unificar la carga de parkings y reiniciar la simulación desde los cambios de hora. Quedan 17 advertencias. |
| Dividir la pantalla principal, migrar los datos a Git LFS, aumentar las muestras y restringir CORS | Aplazadas. |
| Corregir enlaces, completar backlog, renombrar issues y actualizar documentación de proceso | Pendiente en GitHub. Se priorizan la trazabilidad, las evidencias de entrega y el trabajo técnico pendiente. Reconstruir dailies, burndowns o estimaciones antiguas queda aplazado. |

## Antonio Bucciarelli Imbrondone, Pablo Hernández Roldan y Andrés Fernández Cordero

### HU-15 · Ruta equilibrada

Con peso `w`, la ruta minimiza `(1 − w) × distancia + w × metros al sol`. Ambas magnitudes se miden en metros. Para `w = 0,5`, el coste es su promedio. La ruta rápida minimiza distancia bajo el supuesto de velocidad constante.

Caso reproducido con `node routing/check-alternatives.cjs 35 180 0.5 --campus`. Origen **40.4498328, −3.7332325** y destino **40.44972, −3.730998**. El diagnóstico usa una elevación de 35° y un acimut de 180° como entradas fijas.

| Alternativa | Distancia | Metros al sol | Coste al 50 % |
|---|---:|---:|---:|
| Rápida | 247,71 m | 246,39 m | 247,05 m |
| Equilibrada | 249,69 m | 181,31 m | 215,50 m |

La equilibrada debe ganar con esos datos. Añade **1,98 m** de recorrido y evita **65,08 m** al sol. Con peso cero debe ganar la opción más corta. Para una Review en la app, registrar fecha, hora, dispositivo y resultado observado. Los ángulos fijos del diagnóstico se usan solo en la prueba técnica.

### HU-18 · Disponibilidad de aparcamiento

- Sin datos de ocupación, el mapa muestra «Sin datos de ocupación» y la API devuelve `null`. Registrar solicitudes conserva ese resultado.
- Con ocupación conocida, queda pendiente acordar una fuente, la capacidad, la antigüedad máxima del dato y un caso de prueba. Por ejemplo, con un recuento fiable de 8 plazas ocupadas de 10 se pueden mostrar 2 plazas libres en el momento de la medición. Mantener HU-18 abierta hasta que se cumpla el criterio acordado.

### Definition of Done propuesta para aprobar en equipo

Una historia se puede dar por terminada cuando está integrada en una versión identificable, se han comprobado sus criterios de aceptación y la issue enlaza el cambio y el resultado. Para una demo de rutas, guardar origen, destino, fecha, hora, resultado esperado y observado. Si se mantiene el límite de tres segundos de HU-14, fijar dispositivo y punto de inicio de la medición.

| Hallazgo de la auditoría | Estado y siguiente paso |
|---|---|
| C-01 · Backlog y trazabilidad | Pendiente en GitHub. Conciliar las 20 historias y adjuntar evidencia real a los cierres. |
| M-01 · Criterios de HU-15 y HU-18 | Aplicados localmente el caso reproducible de HU-15 y el estado sin ocupación de HU-18. Quedan la publicación en las fichas y la decisión sobre la fuente de ocupación. |
| M-02 y M-03 · Contingencias e historial de riesgos | Pendiente en la wiki. El registro debe identificar responsable, señal, respuesta, fecha y estado de cada riesgo. |
| L-01 · Numeración de S1 | Pendiente en la wiki. Aclarar si «#1» era numeración interna. |
| M-04 a M-07 · Evidencias de S2 a S5 | Pendiente en la wiki. Las comprobaciones específicas de cada sprint figuran en la lista de abajo. |
| M-08 · Planning y Sprint Goal | Propuesta para próximas iteraciones. Acordar un resultado demostrable, dimensionar las historias grandes y registrar cambios de alcance. |
| M-09 · Review y retrospectiva | Pendiente en la wiki. Registrar la versión mostrada, el resultado y una acción de mejora verificable. |
| M-10 · Definition of Done | Borrador local listo para que el equipo lo acuerde y lo publique. |
| Observaciones INVEST sobre HU-04 y HU-14 | Se aplaza retocar HU-04 por la dependencia entre vistas. Para HU-14 se propone concretar la medición de los tres segundos y dividir el trabajo futuro si facilita su aceptación. |

## Verificación local

- Backend: 52 pruebas superadas tras integrar las suites HU-17 y HU-18 de `origin/main`. Cubren la franja consultada, la ocupación desconocida y el rechazo de IDs inexistentes sin modificar las estadísticas.
- App: 58 pruebas superadas, incluido el mensaje de error del buscador. TypeScript sin errores. Lint sin errores y con 17 advertencias.
- Se ajustó la prueba móvil de selección de destino para usar el flujo explícito de rutas y se completó el doble de `Platform.select`.
- Diagnóstico nativo del campus: la alternativa equilibrada recorre 1,98 m más y evita 65,08 m al sol en el caso de HU-15.

## Pendiente en GitHub

- [ ] **Wiki y Projects · Ambos equipos.** Corregir enlaces al repositorio antiguo o de plantilla. Conciliar las 20 historias con sus issues y los estados del tablero. Enlazar [HU-03.1 con #20](https://github.com/jolara04-svg/Buscador_Sombras/issues/20) y [HU-03.2 con #3](https://github.com/jolara04-svg/Buscador_Sombras/issues/3). Comprobar [HU-02 / #2](https://github.com/jolara04-svg/Buscador_Sombras/issues/2) y adjuntar evidencia de las historias aceptadas.
- [ ] **Issues y planificación · Pedro y Rodrigo.** Renombrar issues activas con títulos descriptivos. Añadir al backlog el trabajo técnico pendiente y darle prioridad, tamaño y sprint cuando corresponda.
- [ ] **Reviews · Antonio, Pablo y Andrés.** En S1, aclarar si «#1» era un número de tarea. En S2, indicar qué se aceptó del visor. En S3, contrastar las pruebas con el commit `03aad80` y especificar cuáles se ejecutaron. En S4, identificar la versión del prototipo de rutas y cuándo se integró la API. En S5, aclarar HU-06 y HU-17 y dejar constancia del resultado al cierre.
- [ ] **Retrospectivas y reflexión · Ambos equipos.** Completar las páginas con lo que el equipo pueda acreditar. Registrar una acción concreta, su responsable y cómo se revisará en el siguiente sprint.
- [ ] **Riesgos · Ambos equipos.** Enlazar desde la portada un registro con ID estable, fecha, estado, responsable, señal y contingencia. Para cobertura incompleta, explicar la limitación y ofrecer la rápida cuando proceda. Para aparcamiento sin datos, mostrar el estado desconocido. Para el addon que no arranca, registrar el error y probar la demo en el entorno de referencia.
- [ ] **Aceptación · Antonio, Pablo y Andrés.** Actualizar HU-15 y HU-18 con los criterios anteriores. Acordar la Definition of Done y publicar en la Review el commit, el caso demostrado y el resultado. Para próximas iteraciones, fijar un objetivo demostrable y registrar los cambios de alcance.
