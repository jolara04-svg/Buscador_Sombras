# Memoria del Proyecto - Ingeniería del Software I (DGMAT)
**Curso:** 2026 - 2027  
**Fecha de entrega:** 18 de diciembre de 2026  

---

## Tabla de Contenidos
1. [Introducción](#1-introducción)
2. [Metodología Ágil: Scrum](#2-metodología-ágil-scrum)
   - [2.1. Estructura y funcionamiento del equipo Scrum](#21-estructura-y-funcionamiento-del-equipo-scrum)
   - [2.2. Historias de Usuario](#22-historias-de-usuario)
   - [2.3. Sprint Reviews](#23-sprint-reviews)
   - [2.4. Sprint Retrospectives](#24-sprint-retrospectives)
   - [2.5. Sprint Plannings](#25-sprint-plannings)
   - [2.6. Product Backlog](#26-product-backlog)
   - [2.7. Sprint Backlog](#27-sprint-backlog)
   - [2.8. Descripción del contenido del repositorio en GitHub](#28-descripción-del-contenido-del-repositorio-en-github)
3. [Otras tareas de gestión del proyecto](#3-otras-tareas-de-gestión-del-proyecto)
   - [3.1. Gestión de Riesgos](#31-gestión-de-riesgos)
   - [3.2. Revisiones Técnicas Formales (RTF)](#32-revisiones-técnicas-formales-rtf)
4. [Código y Pruebas](#4-código-y-pruebas)
5. [Uso de IA Generativa](#5-uso-de-ia-generativa)
6. [Descripción del trabajo realizado por cada miembro del grupo](#6-descripción-del-trabajo-realizado-por-cada-miembro-del-grupo)

---

## 1. Introducción
* **Descripción del proyecto:** *(Breve resumen de en qué consiste el sistema desarrollado y su propósito).*
* **Enlace a la Release definitiva:** *(Añadir enlace a la Release limpia creada en GitHub para la entrega).*
* **Evolución general:** *(Visión global de cómo ha ido evolucionando el producto y el proceso de trabajo a lo largo del cuatrimestre).*

---

## 2. Metodología Ágil: Scrum

### 2.1. Estructura y funcionamiento del equipo Scrum
* **Roles del equipo:**
  * **Product Owner:** Galileo García Herraiz ([@galileogUCM](https://github.com/galileogUCM))
  * **Scrum Master:** Ouyang Zhou Zhou ([@whymee-byte](https://github.com/whymee-byte))
  * **Developers:**
    * Min Guan ([@Min-Guan](https://github.com/Min-Guan))
    * José Manuel Lara Domenech ([@jolara04-svg](https://github.com/jolara04-svg))
    * Víctor Sánchez Romero ([@visanc11](https://github.com/visanc11))
    > Tanto el *Product Owner* como el *Scrum Master* participan también activamente en las tareas de desarrollo del proyecto junto al resto de *Developers*.

* **Organización, reuniones y aplicación de Scrum:** 
  * **Transparencia y seguimiento diario (*Daily Scrums*):** Uno de los pilares de Scrum es la comunicación continua y la transparencia sobre el estado del trabajo. Para cumplirlo de forma ágil, quedábamos presencialmente casi todos los días en la cafetería de la facultad de Ciencias Matemáticas. Estas reuniones rápidas funcionaban como nuestras *Daily Scrums*: servían para que todos supiéramos qué había avanzado cada compañero, detectar bloqueos a tiempo y coordinar los siguientes pasos sin perder tiempo.
  * **Planificación colaborativa y autoorganización (*Sprint Planning*):** El primer día de cada nuevo sprint realizábamos una reunión más extensa para organizar la iteración. En ella el *Product Owner* presentaba las prioridades, seleccionábamos las Historias de Usuario a abordar, consensuábamos las nuevas tecnologías que íbamos a incorporar y, siguiendo el principio de **autoorganización** de Scrum, cada miembro del equipo asumía voluntariamente las tareas técnicas que iba a desarrollar.
  * **Inspección y adaptación mediante las *Sprint Retrospectives*:** La clave de aplicar bien Scrum no es hacerlo perfecto desde el primer día, sino usar sus mecanismos para mejorar iteración tras iteración. Al principio del curso, durante los primeros sprints, nos costó organizarnos de forma eficiente y tener claro qué tareas asumía cada uno. De hecho, lo dejamos reflejado en la *Sprint Retrospective* del Sprint 2:
    > *"La cohesión del grupo es decente, pero todavía queda un montón por mejorar respecto a la organización de los contenidos, de la asignación de tareas y la comunicación entre integrantes del equipo. Cada uno debe tener clara la labor que tiene durante el sprint y qué problemas tiene que abordar."*
  * **Evolución real del equipo:** Gracias a tomar en serio estas retrospectivas al cierre de cada sprint, aplicamos el ciclo de **inspección y adaptación** propio de Scrum. Analizamos qué estaba fallando y corregimos el rumbo: empezamos a definir y autoasignarnos desde el primer día qué tareas concretas iba a abordar cada miembro en el tablero, mejorando además la comunicación interna. Esto reforzó la autoorganización del equipo y nos permitió trabajar de forma mucho más ordenada y productiva en los siguientes sprints.

* **Herramientas y tecnologías utilizadas:**
  * **Control de versiones y desarrollo colaborativo:** **GitHub** como repositorio central del proyecto, integrando los avances de forma incremental sobre la rama principal (`main`) mediante *commits* frecuentes y creando *Releases* para las entregas formales.
  * **Gestión de tareas y seguimiento Scrum:** **GitHub Projects** e **Issues** para mantener actualizados el *Product Backlog* y los *Sprint Backlogs*, permitiendo visualizar el estado de cada tarea en un tablero.
  * **Comunicación y documentación del equipo:** Además de las reuniones presenciales diarias en la facultad, utilizamos **WhatsApp** para la comunicación rápida del día a día, y **Markdown** para redactar las actas de los eventos Scrum y la documentación del proyecto.
  * **Stack tecnológico y entornos de ejecución:**
    * **Backend y procesamiento de datos:** **Node.js** (v22.13+) para el servidor y la lógica de enrutamiento, apoyado por **Python** (con *NumPy*, *pygame*, *PyOpenGL*, *trimesh* y *osmium*) para el procesamiento de grafos geográficos de OpenStreetMap y el cálculo de exposición solar, además de **C++** para compilar el módulo nativo (*addon*) de sombras.
    * **Frontend / Aplicación móvil y web:** **Expo (React Native)** con **TypeScript / JavaScript** y **Three.js** para la visualización 3D y la interfaz de usuario, probada tanto en navegador web como en emulador Android y dispositivos móviles físicos.
    * **Gestión de paquetes, calidad y pruebas:** **npm** y **pip** para la gestión de dependencias, junto con herramientas de verificación estática y testing (`npm test`, `npm run lint` y `tsc`).

### 2.2. Historias de Usuario

A lo largo del desarrollo del proyecto **Buscador de Sombras** se definieron un total de **20 Historias de Usuario** (numeradas de `HU-01` a `HU-19`, incluyendo el desglose de `HU-03` en `HU-03.1` y `HU-03.2`).

Para estimar el esfuerzo de cada historia utilizamos **tallas de camiseta (T-Shirt Sizing: S, M, L, XL)**, justificando cada asignación según su complejidad técnica, dependencias con el motor 3D o de enrutamiento y volumen de datos requerido.

#### Resumen de estado y trazabilidad con el Product Backlog
De acuerdo con el tablero de seguimiento en **GitHub Projects** al cierre del proyecto:
* **Historias completadas e integradas en el producto final (`Done` — 19 historias):** `HU-01`, `HU-02`, `HU-03.1`, `HU-03.2`, `HU-04`, `HU-05`, `HU-06`, `HU-07`, `HU-08`, `HU-09`, `HU-10`, `HU-11`, `HU-12`, `HU-13`, `HU-14`, `HU-15`, `HU-16`, `HU-17` y `HU-18`.
* **Historias descartadas / fuera del alcance final (`Backlog` — 1 historia):** `HU-19` (*Reportar cambios en el mapa*), que permaneció en el *Backlog* sin asignarse a ningún sprint al tratarse de una funcionalidad de mantenimiento participativo pensada para una fase posterior al despliegue.

---

#### 1. Historias de Usuario incluidas en el producto final (`Done`)

##### HU-01: Mapa con mi ubicación
* **Issue en GitHub:** `#1` | **Estado:** Completada (`Done`) | **Sprints:** Sprint 1, 2 y 3
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **ver mi ubicación en un mapa** para **orientarme**.
* **Prioridad:** **Alta** — Es una funcionalidad núcleo; sin el visor de mapa interactivo y la geolocalización del usuario, las demás funcionalidades no pueden operar.
* **Estimación (Tamaño):** **M** — Cargar un mapa base e integrar la API de geolocalización es una tarea de complejidad media; no requiere un backend complejo para empezar, pero implica gestionar permisos de ubicación y posibles fallos de conexión.
* **Condiciones de aceptación:**
  - [x] El mapa carga correctamente.
  - [x] Muestra un indicador con la posición actual del usuario.
  - [x] Permite realizar zoom y desplazamiento libre.

##### HU-02: Visualización del campus
* **Issue en GitHub:** `#2` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 2
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **visualizar el campus con edificios y árboles** para **orientarme**.
* **Prioridad:** **Media** — Aporta gran valor visual para la orientación, pero depende de que la geolocalización y el visor base (`HU-01`) estén operativos primero.
* **Estimación (Tamaño):** **L** — Cargar y gestionar capas personalizadas, activos visuales y modelos 3D en un mapa consume bastantes recursos de cómputo y requiere optimizaciones de rendimiento.
* **Condiciones de aceptación:**
  - [x] Se cargan los elementos representativos del campus (edificios principales y zonas de vegetación) en pantalla.
  - [x] Al seleccionar o tocar un edificio, se muestra una etiqueta con su nombre oficial.

##### HU-03.1: Navegación mediante coordenadas en el mapa 3D
* **Issue en GitHub:** `#20` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 2
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **visualizar el municipio de Madrid dadas unas coordenadas adecuadas** para **orientarme**.
* **Prioridad:** **Media** — Permite posicionar y validar áreas concretas del mapa de Madrid mediante coordenadas de forma directa, facilitando tanto la exploración como las pruebas del entorno 3D.
* **Estimación (Tamaño):** **S** — Consiste en habilitar la entrada/recepción de coordenadas válidas y centrar la carga del fragmento (*chunk*) correspondiente sobre el visor ya implementado.
* **Condiciones de aceptación:**
  - [x] Poder introducir coordenadas adecuadas y que el mapa muestre la posición exacta en la que se encuentra junto con ese mismo *chunk*.

##### HU-03.2: Navegación en el mapa 1 (Rotación y Zoom 3D)
* **Issue en GitHub:** `#3` | **Estado:** Completada (`Done`) | **Sprints:** Sprint 2 y Sprint 3
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **poder rotar y hacer zoom en el mapa 3D** para **explorar el campus desde distintos ángulos**.
* **Prioridad:** **Alta** — Dado que el mapa incluye representación 3D (`HU-02`), la rotación y el control de cámara son imprescindibles para evitar que los edificios tapen la visibilidad de caminos o puntos de interés.
* **Estimación (Tamaño):** **M** — Aunque los motores y librerías de mapas 3D incluyen gestos y controles de cámara nativos, el esfuerzo principal reside en configurar límites de cámara para evitar que el usuario se pierda fuera del área y suavizar las animaciones.
* **Condiciones de aceptación:**
  - [x] Existen controles táctiles/de ratón para rotación y zoom.
  - [x] La vista cambia fluidamente en tiempo real sin recargar la página o pantalla.

##### HU-04: Navegación en el mapa 2 (Alternancia 2D / 3D)
* **Issue en GitHub:** `#4` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 2
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **alternar el mapa entre 2D y 3D** para **elegir la perspectiva más cómoda**.
* **Prioridad:** **Media** — Mejora la usabilidad y la accesibilidad del visor, pero no impide el funcionamiento básico del mapa si se retrasa.
* **Estimación (Tamaño):** **S** — Es una tarea acotada de interfaz de usuario y ajuste de inclinación/proyección de cámara.
* **Condiciones de aceptación:**
  - [x] Existe un botón visible para alternar entre vista 2D y 3D.
  - [x] La vista cambia instantáneamente sin necesidad de recargar la pantalla.

##### HU-05: Posición solar por fecha y hora
* **Issue en GitHub:** `#5` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 2
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **ver la posición del sol para una fecha y hora determinada** para **ver la iluminación del campus**.
* **Prioridad:** **Alta** — Es el motor astronómico base; sin el cálculo matemático de la posición solar no es posible proyectar sombras dinámicas ni simular el paso del tiempo.
* **Estimación (Tamaño):** **M** — Existen librerías estándar (como *SunCalc*) que calculan el azimut y la elevación del sol según coordenadas GPS y hora, por lo que el esfuerzo se centra en vincular esa matemática con la fuente de luz del motor 3D.
* **Condiciones de aceptación:**
  - [x] El usuario puede seleccionar una fecha y hora mediante un selector.
  - [x] El sistema calcula las coordenadas solares en la ubicación seleccionada.
  - [x] La luz direccional del escenario 3D cambia de ángulo e intensidad simulando ese momento del día.

##### HU-06: Simulación horaria del sol
* **Issue en GitHub:** `#6` | **Estado:** Completada (`Done`) | **Sprints:** Sprint 4 y ampliación en Sprint 5
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **simular el paso del tiempo** para **ver cómo cambia la posición del sol**.
* **Prioridad:** **Media** — Mejora la experiencia de usuario de la `HU-05`, permitiendo observar la evolución temporal de la luz de forma animada en lugar de estática.
* **Estimación (Tamaño):** **M** — Apoyándose en la `HU-05`, consiste en implementar un bucle temporal que incremente la hora progresivamente y actualice la iluminación en pantalla de forma continua.
* **Condiciones de aceptación:**
  - [x] La interfaz incluye un control con botón de reproducción (*play/pause*) y una barra deslizante (*slider*).
  - [x] Al reproducir la animación, la iluminación del campus cambia de forma continua y fluida.

##### HU-07: Proyección de sombras
* **Issue en GitHub:** `#7` | **Estado:** Completada (`Done`) | **Sprints:** Sprint 3 y Sprint 4
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **ver las proyecciones del sol por los árboles y edificios** para **ver zonas de sombra**.
* **Prioridad:** **Alta** — Es la funcionalidad visual clave para peatones y ciclistas que buscan trayectos o zonas de descanso protegidas del sol.
* **Estimación (Tamaño):** **L** — Calcular las sombras de múltiples edificios y árboles en tiempo real consume bastantes recursos gráficos, requiriendo optimización de *shaders* y geometría para mantener fluidez.
* **Condiciones de aceptación:**
  - [x] Los edificios y árboles 3D proyectan sombras dinámicas sobre el terreno y otras estructuras según la posición del sol.
  - [x] La longitud y dirección de las sombras se ajustan automáticamente al cambiar de hora o fecha.

##### HU-08: Consulta de sombra por hora
* **Issue en GitHub:** `#8` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 5
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **seleccionar una hora determinada** para **ver dónde habrá sombra en ese momento**.
* **Prioridad:** **Media** — Permite planificar con precisión una visita o trayecto puntual a una hora específica.
* **Estimación (Tamaño):** **S** — Tarea reducida de interfaz que conecta la selección puntual del usuario con las funciones ya construidas en `HU-05` y `HU-07`.
* **Condiciones de aceptación:**
  - [x] El usuario puede elegir o ingresar una hora exacta.
  - [x] El mapa congela la iluminación y muestra las sombras exactas correspondientes a esa hora específica.

##### HU-09: Consulta de sombra por punto
* **Issue en GitHub:** `#9` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 5
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **seleccionar un punto del mapa** para **ver a qué horas estará a la sombra**.
* **Prioridad:** **Baja** — Es una funcionalidad analítica avanzada complementaria al flujo principal de navegación.
* **Estimación (Tamaño):** **XL** — A diferencia de renderizar sombras en escena, requiere realizar un análisis geométrico de intersección con edificios y vegetación a lo largo de toda la franja horaria diurna para ese punto concreto.
* **Condiciones de aceptación:**
  - [x] Al seleccionar un punto, se muestran intervalos con hora local, estado y duración.
  - [x] El estado se calcula con la posición solar y la máscara geométrica disponible de edificios y árboles.
  - [x] Si no hay datos de cobertura o no está conectado el cálculo geométrico, se muestra «Sombra no calculable» para ese intervalo (nunca se presenta la falta de datos como sol directo).
  - [x] Validado con un punto con sombra diurna conocida, uno expuesto y uno fuera de cobertura.

##### HU-10: Evolución estacional de la sombra
* **Issue en GitHub:** `#10` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 5
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **comparar la sombra en distintas estaciones** para **planificar rutas futuras**.
* **Prioridad:** **Baja** — Función analítica y de planificación a largo plazo que aporta contexto adicional sin interrumpir la navegación básica.
* **Estimación (Tamaño):** **M** — Se apoya por completo en el motor solar ya construido (`HU-05`), añadiendo selectores predefinidos de fechas representativas de cada estación.
* **Condiciones de aceptación:**
  - [x] Existe un selector de estación (primavera, verano, otoño, invierno).
  - [x] Al cambiar la estación, la inclinación y posición del sol cambian automáticamente actualizando las sombras en el mapa.

##### HU-11: Selección de origen y destino
* **Issue en GitHub:** `#11` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 3
* **Descripción:** Como **peatón / ciclista**, quiero **seleccionar una posición de origen y otra de destino** para **calcular la ruta entre ambos**.
* **Prioridad:** **Alta** — Es la base imprescindible para cualquier sistema de cálculo de rutas.
* **Estimación (Tamaño):** **M** — Tarea enfocada en la interacción de usuario sobre el mapa, obtención de ubicación actual y gestión de marcadores visuales diferenciados.
* **Condiciones de aceptación:**
  - [x] El usuario puede indicar los puntos A (origen) y B (destino) tocando directamente el mapa o pulsando "Usar mi ubicación actual".
  - [x] Aparecen marcadores gráficos bien diferenciados para origen y destino.
  - [x] Se incluye un botón para limpiar o intercambiar la selección de puntos.

##### HU-12: Búsqueda de lugares
* **Issue en GitHub:** `#12` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 3
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **buscar lugares por nombre** para **seleccionar destino, origen o zona de aparcamiento más fácilmente**.
* **Prioridad:** **Alta** — Muy útil para usuarios que no conocen las coordenadas exactas y buscan por nombre de edificio, facultad, calle o aparcamiento.
* **Estimación (Tamaño):** **M** — Requiere estructurar el índice/base de datos de nombres y coordenadas y conectarlo con un componente de búsqueda con autocompletado en tiempo real.
* **Condiciones de aceptación:**
  - [x] Barra de búsqueda con autocompletado en tiempo real al escribir el nombre de un lugar.
  - [x] Al seleccionar un resultado, el mapa hace zoom y centra la cámara sobre la ubicación elegida.
  - [x] Permite asignar directamente ese punto como Origen o Destino.

##### HU-13: Ruta más rápida
* **Issue en GitHub:** `#13` | **Estado:** Completada (`Done`) | **Sprints:** Sprint 4 y Sprint 5
* **Descripción:** Como **peatón / ciclista**, quiero **ver la ruta más rápida entre dos puntos** para **llegar cuanto antes**.
* **Prioridad:** **Alta** — Es el comportamiento estándar fundamental que todo usuario espera de una aplicación de mapas al solicitar un trayecto.
* **Estimación (Tamaño):** **L** — Requiere construir e integrar la red de caminos peatonal (grafo de navegación de OpenStreetMap) y aplicar un algoritmo de cálculo de camino mínimo.
* **Condiciones de aceptación:**
  - [x] El sistema calcula y dibuja en el mapa el camino con menor distancia/tiempo.
  - [x] Muestra un panel con el tiempo estimado de llegada y la distancia total.

##### HU-14: Ruta más sombreada
* **Issue en GitHub:** `#14` | **Estado:** Completada (`Done`) | **Sprints:** Sprint 4 y Sprint 5
* **Descripción:** Como **peatón / ciclista**, quiero **ver la ruta más sombreada entre dos puntos** para **reducir el calor y la exposición solar recibidos**.
* **Prioridad:** **Media** — Constituye la propuesta de valor diferenciadora del proyecto, aunque requiere tener operativos previamente el motor de rutas (`HU-13`) y el motor de sombras (`HU-07`).
* **Estimación (Tamaño):** **XL** — Es la historia de mayor complejidad técnica: implica cruzar los tramos del grafo con el cálculo de exposición solar (módulo nativo/shaders) para penalizar los tramos al sol y recalcular el trayecto óptimo dentro de un presupuesto de tiempo estricto.
* **Condiciones de aceptación:**
  - [x] Dado origen, destino, fecha y hora, calcula y dibuja la ruta usando los tramos con cobertura conocida, mostrando longitud, duración estimada, metros sombreados, metros al sol y cobertura desconocida por separado.
  - [x] Los tramos sin datos nunca se clasifican como sol ni como sombra.
  - [x] Si es de noche, la preferencia de sombra es cero o no hay cobertura comparable, informa el motivo y ofrece la ruta rápida.
  - [x] Rendimiento verificado (percentil 95 de 10 ejecuciones $\le 3\text{ s}$ entre API y renderizado).

##### HU-15: Ruta equilibrada
* **Issue en GitHub:** `#15` | **Estado:** Completada (`Done`) | **Sprints:** Sprint 4 y Sprint 5
* **Descripción:** Como **peatón / ciclista**, quiero **ver la ruta que equilibre sombra y tiempo** para **reducir el calor y la exposición solar sin dar rodeos excesivos**.
* **Prioridad:** **Media** — Mejora intermedia muy útil para el usuario, aunque no bloqueaba la entrega del núcleo de rutas.
* **Estimación (Tamaño):** **L** — Reutiliza la arquitectura de `HU-14`, ajustando la función de coste para ponderar al 50 % la duración relativa y la fracción de metros al sol.
* **Condiciones de aceptación:**
  - [x] Minimiza $\text{score} = 0,5 \times \frac{\text{duración ruta}}{\text{duración rápida}} + 0,5 \times \frac{\text{metros al sol}}{\text{metros totales}}$.
  - [x] Evalúa solo alternativas con cobertura conocida y comunica aparte la longitud desconocida.
  - [x] Muestra comparación de duración, longitud y fracción al sol frente a la ruta rápida, cumpliendo el umbral de rendimiento ($\text{P95} \le 3\text{ s}$).
  - [x] De noche coincide con la ruta rápida explicando que no hay exposición solar.

##### HU-16: Preferencias de ruta
* **Issue en GitHub:** `#16` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 5
* **Descripción:** Como **peatón / ciclista**, quiero **ajustar la importancia de la sombra frente a la distancia o el tiempo** para **elegir la ruta según mis preferencias**.
* **Prioridad:** **Media** — Personaliza la experiencia permitiendo graduar dinámicamente el comportamiento entre `HU-13`, `HU-14` y `HU-15`.
* **Estimación (Tamaño):** **M** — Consiste en incorporar un control deslizante (*slider*) en la interfaz y trasladar el peso seleccionado como parámetro al algoritmo de búsqueda de rutas.
* **Condiciones de aceptación:**
  - [x] Control deslizante que permite graduar la prioridad entre "Máxima Sombra" y "Menor Tiempo".
  - [x] Al modificar el control, el sistema recalcula y actualiza la ruta proyectada en el mapa en tiempo real.

##### HU-17: Aparcamiento con sombra
* **Issue en GitHub:** `#17` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 5 *(añadida fuera de la selección inicial)*
* **Descripción:** Como **conductor**, quiero **saber qué zonas de aparcamiento tendrán sombra durante mi estancia** para **evitar que el coche se caliente**.
* **Prioridad:** **Media** — Cubre el caso de uso principal para el perfil de conductor, ampliando la utilidad de la aplicación más allá del desplazamiento peatonal.
* **Estimación (Tamaño):** **XL** — Exige evaluar el cálculo de proyección de sombras (`HU-07`) de manera iterativa sobre un rango horario completo en los polígonos definidos como zonas de aparcamiento.
* **Condiciones de aceptación:**
  - [x] El conductor puede seleccionar un aparcamiento y definir un rango horario de permanencia.
  - [x] Muestra el porcentaje de sombra solo si existe geometría y datos de cobertura para todo el intervalo; en caso contrario muestra «Sombra no calculable».
  - [x] Validado con un aparcamiento con sombra conocida, uno expuesto y uno fuera de cobertura.

##### HU-18: Probabilidad de plaza libre
* **Issue en GitHub:** `#18` | **Estado:** Completada (`Done`) | **Sprint:** Sprint 5
* **Descripción:** Como **conductor**, quiero **conocer la probabilidad de que haya una plaza libre en una zona y franja horaria** para **decidir dónde dirigirme**.
* **Prioridad:** **Baja** — Funcionalidad complementaria avanzada que no forma parte del núcleo de sombras y geolocalización.
* **Estimación (Tamaño):** **XL** — Alta complejidad técnica y de datos al requerir historiales de ocupación, calibración de umbrales y un modelo predictivo validado.
* **Condiciones de aceptación:**
  - [x] Muestra probabilidad o categoría («Alta», «Media», «Baja») únicamente si procede de datos históricos y de un modelo documentado con umbrales acordados.
  - [x] Ante ausencia de historial muestra «Sin datos suficientes» (nunca un porcentaje sintético).
  - [x] Validado con muestras sin historial y muestras con ocupación conocida.

---

#### 2. Historias de Usuario descartadas / fuera del producto final (`Backlog`)

##### HU-19: Reportar cambios en el mapa
* **Issue en GitHub:** `#19` | **Estado:** No iniciada / Fuera del alcance final (`Backlog`) | **Sprint:** Sin sprint asignado
* **Descripción:** Como **peatón / ciclista / conductor**, quiero **reportar cambios en el mapa (árboles, edificios, sombras, zonas de aparcamiento)** para **que las recomendaciones de sombra sigan siendo precisas**.
* **Prioridad:** **Baja** — Es un mecanismo de mantenimiento colaborativo que solo cobra sentido una vez que la aplicación está publicada y en uso continuo en producción.
* **Estimación (Tamaño):** **L** — Implica diseñar el formulario de reporte en el cliente y construir un servicio backend con persistencia y panel de moderación para gestionar las incidencias.
* **Motivo de exclusión:** Se mantuvo en el *Backlog* y se decidió dejarla fuera del producto final para priorizar la estabilidad, el rendimiento y la precisión geométrica del motor de rutas con sombra y los casos de uso principales dentro del tiempo del cuatrimestre.
* **Condiciones de aceptación:**
  - [ ] Formulario desplegable al pulsar sobre un punto del mapa que permite seleccionar el tipo de incidencia (ej. *"árbol podado"*, *"obras"*, *"edificio nuevo"*) y adjuntar un comentario.
  - [ ] Almacenamiento del reporte en base de datos para su posterior revisión o moderación.

### 2.3. Sprint Reviews

#### 2.3.1. Sprint 1: Establecimiento de las bases del proyecto

**Completado:**

- Backlog inicial de HU redactado.
- Roles Scrum asignados.
- Lenguajes y tecnologías decididos.
- Repositorio configurado.

**Backlog actualizado:**

- HU revisadas.

---

#### 2.3.2. Sprint 2: Primera versión funcional del producto

**Completado:**

- Tenemos disponible un escaneo del municipio de Madrid con los edificios en 3D.
- El backend contiene la información de los mapas divididos en chunks y permite que, cuando el usuario solicite unas coordenadas, pueda devolver el lugar correspondiente sin cargar el mapa entero.
- Tenemos una primera versión funcional de nuestro programa con tanto un visor 2D (mapa integrado) como un visor 3D.

**Demo:** Es la primera versión funcional de nuestro programa

**Feedback recibido:** De momento el usuario de la aplicación no nos ha dicho nada.

**Backlog actualizado:** 

- Algunas historias de usuario eran demasiado grandes y fueron desmenuzadas en otras más accesibles para este segundo sprint.

---

#### 2.3.3. Sprint 3: Integración de funcionalidades y mejora de la interfaz

**Problemas encontrados:**

- Edificios no alineados al plano, por los cambios de elevación del terreno (**Pendiente de solución**).
- No se muestra la Facultad de Informática en un chunk.
- Errores de la alineación de las sombras (**SOLUCIONADO**).
- Zoom descontrolado y errores al inclinar la cámara (**SOLUCIONADO**).

**Completado:**

- **Geolocalización:** Integración de la librería `expo-location` y configuración de permisos para centrar el mapa en la posición del usuario.
- **Proyección de sombras:** Implementación de shaders para la proyección de sombras.
- **Búsqueda y UI:** Implementación del buscador local con Fuzzy Search y rediseño de la interfaz.
- **Visualización 3D:** Mejora del visor 3D para cargar más chunks simultáneamente y desplazamiento por el entorno mediante teclas WASD.

**Demo:** De la demo ya tenemos la versión 3D en funcionamiento aunque con algunos errores, también tenemos implementado la visualización de varios chunks a mismo tiempo e está implementado el OpenStreetView como mapa 2D

**Feedback recibido:** De momento el usuario de la aplicación no nos ha dicho nada, ya que no nos han hecho ningún RTV.

**Backlog actualizado:** Se ha añadido la HU-3.2.

---

#### 2.3.4. Sprint 4: Optimización del entorno 3D e incorporación de vegetación

**Problemas encontrados:**

- Edificios no alineados al plano, por los cambios de elevación del terreno (**SOLUCIONADO**).
- La malla de vegetación ralentizaba considerablemente la aplicación (**SOLUCIONADO**).
- Falsos errores 404 de edificios 3D (**SOLUCIONADO**).

**Completado:**

- Añadida vegetación 3D para sombras en una capa paralela a los edificios, permitiendo el ajuste de la cantidad de sombra en la aplicación.
- Se resolvieron todos los problemas comentados anteriormente
- `Victor` realizó se implementación del shader para completar las visualizaciones de las sombras en el mapa
- Se hicieron testeos para ver qué tipo de algoritmo utilizar en el cálculo de rutas óptimas
- Se implementó el slider que controla la posición solar.

**Feedback recibido:** De momento el usuario de la aplicación no nos ha dicho nada, ni tampoco hemos recibido ninguna RTV. Sin embargo hemos seguido las recomendaciones del profesor de repartir el trabajo entre los integrantes del equipo. Y así que todo el mundo tenga una media de commits parecida

**Backlog actualizado:** ninguno, se piensa trabajar con las historias presentes

---

#### 2.3.5. Sprint 5: Revisión y cierre del producto

**Pendiente de cierre.**

- **Demo:** Producto final
- **Backlog:** Reconciliado en [Backlog de producto](Backlog-de-producto) con estado de issues consultado el 30/11/2026. Añadir decisión sobre HU-17 y HU-06 y cualquier trabajo no terminado.
- **Todo esto se realizará después de la Sprint 5 antes del cierre del proyecto**

**funcionalidades completadas:** 
- Finalmente se completó el cálculo de rutas óptima
- Se resolvieron errores de código de las que nos hablaron durante las RTVs
- Implementación de la consulta de los aparcamientos y las franjas horarias con las probabilidades de que haya hueco libre.
- También se implementa la búsqueda del aparcamiento.

**Feedback recibido(Gracias a las RTVs):** Se especificará en el apartado 3 pero a gran escala, aclaramos las instrucciones que había en el readme para inicializar nuestro programa, pegamos una vuelta a la asignación de pesos de la sombra, e hicimos más pruebas unitarias para ver que nuestro código realmente funciona.

---
#### 2.3.6 Review final generalizada de todo nuestro proyecto:

Para concluir este apartado, se realizará un análisis de cómo ha ido cambiando nuestra metodología, eficiencia, historias de usuario abarcadas y corrección de errores a lo largo de estos 5 sprints.

En general tuvimos una mejora positiva en el número de historias de usuarios abarcadas durante cada sprint, al principio nos costaba más empezar el proyecto debido a la inexperiencia de todos los integrantes, pero muy rápidamente nos dimos cuenta de que habíamos subestimado nuestra capacidad de desarrollo especialmente con la ayuda de la IA generativa. Esto nos hizo conseguir un gran avance especialmente durante los sprints 3 y 4 donde hemos conseguido consolidar todas las historias relacionadas con la visualización en ambas dimensiones y también el cálculo de las rutas y el shader.

A lo largo de los sprints no hemos tenido un demasiados feedbacks ni pegas respecto al funcionamiento de nuestra aplicación excepto algunas anotaciones del profesor sobre el uso del Github y la wiki o el tablero que se corrigieron y se detallará más en el apartado 2.8 . Respecto a los errores sí que fueron aumentando durante los sprints, muy seguramente debido a que cada vez tenemos más contenido que revisar, lo que hace que sea más común que nos den errores, a veces del código mal planteado o funcionalidades bugeadas, pero esencialmente errores de compatibilidad entre Windows, Android y iOS que fuimos resolviendo pero que no garantizamos compatibilidad con todos los dispositivos existentes.

 En resumen creemos haber hecho un buen trabajo a la hora de manejar a tiempo la entrega de las funcionalidades como habíamos previsto aunque se podría mejorar la implementación para que no surjan tantos errores durante las revisiones.

### 2.4. Sprint Retrospectives

#### 2.4.1. Sprint 1: Primeros pasos y necesidades de coordinación

**Qué fue bien:**

Crear nuestro repositorio de proyecto en GitHub y hacer las historias de usuario correctamente.

**Qué mejorar:**

Coordinación y centralización del proyecto.

**Acciones:**

- ***Centralizar el tablero de trabajo:*** Utilizar GitHub de forma exclusiva para el seguimiento de tareas, vinculando las Historias de Usuario e Issues directamente al repositorio.
- ***Implementar sincronizaciones breves (Dailies):*** Realizar reuniones periódicas de 10-15 minutos para revisar el estado del tablero, identificar bloqueos y coordinar dependencias entre tareas.

**Reflexión:**

Estructurar el repositorio y definir las Historias de Usuario correctamente nos dio un excelente punto de partida técnico y funcional. Sin embargo, para sostener este ritmo necesitamos que el trabajo en equipo sea más fluido. Centralizar la comunicación y las herramientas nos permitirá alinearnos mejor, reaccionar rápido ante imprevistos y aprovechar al máximo la base que ya construimos.

---

#### 2.4.2. Sprint 2: Productividad inicial y dificultades organizativas

**Qué fue bien:**

La eficiencia de este sprint fue bastante buena. Hemos podido hacer muchas más cosas de las que inicialmente teníamos planteadas. Solo queríamos encontrar las herramientas adecuadas para el proyecto y decidir qué tecnologías usar en el frontend y backend.

Al final, no solo acabamos con un backend funcional, sino que también tenemos una versión demo de nuestro proyecto que nos permite visualizar el mapa de Madrid dividido en chunks, además de tener integrado el mapa de OpenStreetView en 2D y poder modificar la posición del sol dependiendo del día y la hora que se escoja, aunque la parte de la sombra proyectada todavía esté en proceso.

Nos mantenemos firmes con el método Scrum, presentando en cada iteración un producto funcional con ligeras modificaciones que lo van mejorando.

**Qué mejorar:**

La cohesión del grupo es decente, pero todavía queda mucho por mejorar respecto a la organización de los contenidos, la asignación de tareas y la comunicación entre integrantes del equipo.

Cada uno debe tener clara la labor que tiene durante el sprint y qué problemas tiene que abordar. Los commits tienen que ir de manera ordenada en sus respectivas ramas y no todos los pull requests deben estar en el main para que se pueda ver de manera lineal la progresión de nuestro proyecto.

**Reflexión:**

Para el próximo Sprint y durante las clases de Ingeniería del Software deberíamos traernos todos el ordenador y así poder trabajar con la máxima eficiencia, identificando los problemas que nos han surgido y asignando a un desarrollador su resolución mientras los demás trabajan en funcionalidades nuevas.

Como hemos visto que tenemos tiempo de sobra para acabar con los objetivos que nos hemos propuesto, podríamos proponer un Sprint Goal más ambicioso o aumentar la calidad de nuestro producto con más funcionalidades.

---

#### 2.4.3. Sprint 3: Mejora de la planificación y detección de carencias

**Qué fue bien:**

En este Sprint, la planificación fue notablemente más realista en comparación con iteraciones anteriores. Logramos una comunicación y coordinación mejores, lo que permitió dividir las tareas de manera que pudimos evitar colisiones en los commits.

Gracias a esta organización, hemos conseguido terminar más tareas y sentar las bases para poder comenzar con el diseño del buscador de rutas y otras historias de usuario.

**Qué mejorar:**

En las clases presenciales de IS1 dedicadas al proyecto, deberíamos organizarnos mejor para aumentar la productividad.

Asimismo, debemos mejorar la división de tareas orientadas a la documentación para que este trabajo no se concentre en la fase final de la iteración y poder garantizar calidad en la entrega.

Por último, y como punto más crítico, comenzamos a trabajar con las pruebas unitarias demasiado tarde en el desarrollo, lo que ha supuesto que para el final del Sprint todavía no tengamos hecha ninguna prueba para controlar que nuestro programa funcione de la manera adecuada y que no haya bugs que estorben su uso o que el usuario pueda aprovechar malintencionadamente.

**Reflexión:**

De cara al próximo Sprint, debemos continuar con la organización y eficiencia que hemos alcanzado en esta iteración, pero añadir código de pruebas.

También podríamos realizar una revisión paulatina de nuestro contenido para tener registrado en la wiki cualquier paso que hayamos dado, pese a lo diminuto que sea. Así podremos detectar futuros errores de manera más sencilla y reflejar el avance real de nuestro proyecto.

Para el siguiente Sprint debemos darle el toque final a la proyección de sombras y también mejorar la interfaz para que el mapa se vea más armónico. Podemos empezar a abordar historias de usuario relacionadas con el movimiento de los usuarios, como asignar pesos a las sombras en el mapa 2D, el cálculo de la vía óptima, la introducción de destinos y rutas, etc.

---

#### 2.4.4. Sprint 4: Consolidación técnica y persistencia de problemas de comunicación

**Qué fue bien:**

En este sprint la visión ha sido más clara y el resultado ha sido una mejora de las funcionalidades clave más clara y tangible.

La implicación y el empeño del equipo de desarrollo y los encargados del apartado gráfico 3D nos han permitido no solo integrar con éxito el cálculo de rutas por sombra y conectar el *shader*, sino también resolver bloqueos técnicos importantes como los edificios desalineados por la elevación y el rendimiento de la malla de vegetación, cuya implementación está en revisión para no sobresaturar el programa con demasiados datos.

Además, actualizar la matriz de riesgos y documentar la API a tiempo ha aportado mucha solidez y orden al proyecto.

**Qué mejorar:**

- **Comunicación proactiva con el cliente/usuario:** Dado que aún no hemos recibido *feedback* en la *Review*, debemos ser más insistentes con las pruebas unitarias para validar las nuevas funcionalidades de sombra cuanto antes y no arrastrar posibles cambios a futuros sprints.

- **Control y trazabilidad en el uso de herramientas de IA:** Mantener la disciplina acordada en los riesgos (hacer *commits* pequeños y revisiones constantes) para comprender al 100% el código generado, evitando falsos errores como los 404 detectados en los modelos 3D.

- **Entendimiento mutuo entre integrantes del equipo:** Debemos asegurarnos de que todos los integrantes del equipo entienden qué tarea específica se les ha asignado, para evitar ambigüedades que causarían un desorden en el equipo de desarrollo, lo que provoca un freno inevitable en el desarrollo de la aplicación y un posible retraso al no poder completar las funcionalidades a tiempo.

**Reflexión:**

Este sprint ha supuesto un punto de inflexión técnico para el proyecto. Hemos pasado de lidiar con problemas base de representación espacial a tener un producto funcional donde el valor principal —el cálculo de rutas optimizadas por sombra teniendo en cuenta tanto edificios como vegetación— ya es una realidad palpable, aunque temprana.

De cara al próximo sprint, nuestro enfoque principal debe centrarse en pulir la experiencia de usuario en dispositivos móviles y conseguir validación externa para asegurar que el producto final cumple con las expectativas reales. Podríamos hacer que personas ajenas al desarrollo de la aplicación probasen las funcionalidades y reportasen los bugs y las dificultades que encuentren.

En cuanto a la integración de los miembros, hemos vuelto a tropezar con la misma piedra, la falta de comunicación efectiva. En este caso, ha causado que se realice una misma tarea dos veces por dos integrantes distintos.

Estos fallos internos son muy perjudiciales, por lo que en los próximos Sprints deberemos prestar mucha más atención a dejar las tareas claras y asignarlas a cada integrante.

---

#### 2.4.5. Sprint 5: Evaluación final del equipo y cierre del proyecto

**¿Qué ha ido bien?**
Hemos conseguido avanzar en la integración del mapa 2D y la visualización 3D de las sombras, mejorando su alineación y representación. Hemos incorporado funcionalidades que mejoran la experiencia del usuario, como la geolocalización, el buscador de lugares y la selección de origen y destino. Hemos conseguido resolver problemas técnicos relacionados con la proyección de sombras y la carga dinámica de edificios y hemos incorporado pruebas automatizadas tanto en el backend como en la aplicación móvil, sentando las bases para detectar posibles errores en futuras modificaciones.
- Todas estas modificaciones fueron introducidas gracias al feedback propuesto por los otros equipos.

**Reflexión:**  Durante este último sprint nos hemos dividido mejor las tareas los que antes se encargaban del desarrollo cambiaron a hacer la especificación del github y viceversa. Seguimos teniendo un problema bastante grave de comunicación, pero hemos estado mejorando respecto al Sprint 4. El principal problema era que dejamos los RTFs para muy tarde lo que hizo que no tuviéramos tiempo de realizar los cambios necesario entre otras cosas.

---
#### 2.4.6 Retrospective final del proyecto entero:

A lo largo de los cinco sprints hemos experimentado una evolución considerable tanto a nivel técnico como organizativo. Durante las primeras iteraciones, nuestras principales dificultades estuvieron relacionadas con la coordinación del equipo, la asignación de tareas y la centralización del trabajo. A medida que avanzaba el proyecto, conseguimos realizar planificaciones más realistas, mejorar la distribución de responsabilidades y aumentar nuestra productividad, lo que nos permitió abordar funcionalidades cada vez más complejas.

Sin embargo, la comunicación entre los integrantes del equipo ha sido el problema más recurrente durante todo el proyecto. Aunque conseguimos mejorar considerablemente en el Sprint 3, en el Sprint 4 volvimos a experimentar dificultades que provocaron la duplicación de tareas. Durante el último sprint conseguimos mejorar el reparto del trabajo mediante el intercambio de responsabilidades entre los integrantes, aunque seguimos sin resolver completamente este problema.

Como aspecto positivo, destacamos nuestra capacidad de adaptación, la implicación del equipo y la resolución progresiva de los problemas técnicos. También hemos aprendido a aprovechar las recomendaciones de otros equipos para mejorar la calidad del producto.

En conclusión, consideramos que hemos evolucionado favorablemente como equipo, aunque nuestra evolución técnica ha sido más constante que la organizativa. De cara a futuros proyectos, debemos mantener una comunicación más constante y efectiva, definir claramente las responsabilidades individuales y distribuir de manera equilibrada las tareas de desarrollo, documentación, pruebas y revisión a lo largo de cada sprint.

---

### 2.5. Sprint Plannings

En esta sección se recoge la evolución de las reuniones de planificación (Sprint Planning) a lo largo del proyecto. El objetivo no es solo documentar las tareas asignadas, sino reflejar cómo el equipo fue madurando en la definición del alcance, en la estimación de esfuerzo y en la auto-organización para repartir el trabajo.

> **Nota sobre la metodología:** En nuestros Plannings, el equipo acordaba el conjunto de objetivos y tareas para la iteración, y posteriormente, siguiendo los principios de auto-organización de Scrum, cada miembro asumía (se auto-asignaba) las tareas en las que iba a trabajar según su disponibilidad y preferencia.

#### 2.5.1. Sprint 1: Los cimientos y la organización inicial
El primer sprint estuvo dedicado a la organización del equipo y a definir los preliminares antes de empezar a programar. Acordamos usar Node.js para unificar el stack y configuramos parcialmente el repositorio. En este punto, las Historias de Usuario (HUs) se definieron de forma deficiente: no contaban con criterios de aceptación, algunas eran demasiado amplias, y no estaban ni priorizadas ni estimadas, por lo que no cumplían el criterio INVEST.

**Tareas del Sprint 1:**

| Tarea | Responsable(s) |
| :--- | :--- |
| Definir Historias de Usuario iniciales (#1) | `@todos` |
| Asignar roles Scrum (#2) | `@todos` |
| Elegir lenguajes y tecnologías (#3) | `@todos` |
| Configurar repositorio (#4) | `@jolara04-svg`, `@Min-Guan`, `@whymee-byte` |

**Evolución hacia el siguiente Planning:** 
Tras la *Review* del Sprint 1, identificamos dos problemas graves de planificación: las HUs no cumplían el criterio INVEST (por la falta de criterios de aceptación, estimaciones y priorización) y teníamos la información dispersa en Google Docs, lo que dificultó la presentación. Para el Sprint 2, planificamos como prioridad migrar toda la gestión a GitHub y refinar las HUs.

---

#### 2.5.2. Sprint 2: Inexperiencia y estimaciones fallidas
En el segundo sprint definimos los roles del equipo, investigamos las tecnologías y empezamos a programar. Al inicio, el equipo tenía poca experiencia; acordamos las tareas de investigación y los miembros se las auto-asignaron. 

**Tareas del Sprint 2:**

| Tarea | Responsable |
| :--- | :--- |
| Revisión de las H.U. y requisitos de aceptación + prioridad de las tareas | `@MinGuan` |
| Investigar sobre tecnologías del backend | `@JoseManuel` |
| Encontrar una versión actualizada del mapa y dividirla en chunks para guardarla en la base de datos | `@GalileoGarcia` |
| Crear un visualizador con un código limpio, a ser posible a mano, o supervisando a la IA | `@VictorSánchez` |
| Organización del proyecto de github, manejar las historias de usuario ya cumplidas por los criterios de aceptación | `@Ouyang` |

**Evolución hacia el siguiente Planning:** 
*   **Ajuste de alcance:** Medimos mal el tamaño de las tareas de investigación, terminándolas en la primera semana. Gracias a la flexibilidad que nos daba la **metodología ágil**, pudimos renegociar el alcance sobre la marcha y añadir un prototipo funcional (calculadora solar, visor 3D y mapa 2D) a mitad de sprint, en lugar de dejar a los miembros inactivos.
*   **Lecciones de la Review:** Tras este sprint, nos propusimos ser más ambiciosos para el Sprint 3, ya que vimos que podíamos asumir más carga de trabajo.
*   **Colisiones:** Tuvimos nuestro primer problema de auto-organización cuando dos personas se auto-asignaron la misma tarea. Para el siguiente sprint, nos aseguramos de que cada tarea tuviera un único responsable claro.

---

#### 2.5.3. Sprint 3: Productividad y adaptación al cambio
Este fue un sprint mucho más productivo. Planificamos un mayor número de HUs y los miembros del equipo se auto-asignaron tareas de forma mucho más precisa desde la reunión inicial.

**Tareas del Sprint 3:**

| Tarea | Responsable |
| :--- | :--- |
| Integrar geolocalización del usuario (HU-01) | `@Min` |
| Implementar shaders y lógica de proyección de sombras (HU-07) | `@Víctor` |
| Carga dinámica de múltiples chunks y navegación 3D mediante teclas WASD (HU-3.2) | `@Ouyang` |
| Mejora de la UI, integración de buscador y de los setters de origen y destino (HU-11, HU-12) | `@Jose` |
| Añadir el código de pruebas unitarias | `@Galileo` |

**Evolución hacia el siguiente Planning:** 
*   **Cambio de alcance sobrevenido:** A mitad de sprint, el profesor introdujo las pruebas unitarias como nuevo requisito. **Gracias a la agilidad de Scrum**, pudimos adaptar el Planning, renegociar las prioridades y un compañero se auto-asignó esta nueva tarea para no frenar el desarrollo.
*   **Lecciones de la Review y deuda técnica:** El sprint terminó con la HU de proyección de sombras no cerrada al 100%, ya que persistía un error visual (edificios flotando). En el Planning del Sprint 4, el equipo priorizó como primera tarea la resolución de este bug para dejar la funcionalidad estable. Además, vimos que las pruebas unitarias debían ser implementadas por el desarrollador de la funcionalidad, y que la gestión de riesgos necesitaba una revisión profunda.

---

#### 2.5.4. Sprint 4: Sobrestimación de la capacidad del equipo
En este sprint intentamos abarcar mucho más de lo que podíamos, especialmente en la parte de cálculo de rutas con sombra. Seguíamos teniendo la dinámica de auto-asignación, pero surgió un problema estructural en la planificación: las tareas de gestión y documentación se veían como algo separado de las tareas de desarrollo, recayendo casi siempre en el mismo miembro del equipo.

**Tareas del Sprint 4:**

| Tarea | Responsable |
| :--- | :--- |
| Revisar, corregir y actualizar la gestión de riesgos del proyecto | `@Min` |
| Conectar el shader con el backend (y corregir edificios flotantes) | `@Víctor` |
| Desarrollar e integrar las historias de usuario orientadas a la búsqueda y cálculo de rutas optimizadas por sombra | `@Ouyang` |
| Implementación de simulación solar (HU-06) | `@Jose` |
| Solucionar los errores de proyección gráfica 3D (completar HU-07) | `@Galileo` |

**Evolución hacia el siguiente Planning:**
*   **Lecciones de la Review y deuda técnica:** El sprint volvió a cerrar con una HU incompleta: la simulación solar (HU-06) presentaba fallos al settear la hora de inicio y fin. Conscientes de la importancia de la calidad, en el Planning del Sprint 5 priorizamos la corrección de estos bugs al principio de la iteración. Asimismo, descubrimos que la complejidad de las rutas por sombra era muy superior a la estimada, y el profesor nos indicó que debíamos repartir la carga de gestión equitativamente.
*   **Colisiones de nuevo:** Volvimos a tener un problema de duplicidad de tareas entre dos compañeros, lo que reforzó la necesidad de planificar con mayor claridad.

---

#### 2.5.5. Sprint 5: Madurez, equilibrio y realismo
Como último sprint, el Planning se centró en equilibrar la carga de trabajo, cerrar las HUs pendientes y resolver la deuda técnica arrastrada. En este punto, el equipo ya había interiorizado las lecciones de las revisiones anteriores. Conseguimos implementar un *workflow* en el que, al auto-asignarse las tareas, cada integrante asumía de forma equitativa tanto el desarrollo de la funcionalidad como la gestión y documentación correspondiente a su propio trabajo, en lugar de separar ambas responsabilidades.

**Tareas del Sprint 5:**

| Tarea | Responsable |
| :--- | :--- |
| Implementar análisis estacional y consultas de sombra por punto y hora (HU-08, HU-09, HU-10) | `@Min` |
| Arreglar errores relacionados con el shader | `@Víctor` |
| Desarrollar e integrar las historias de usuario de búsqueda y cálculo de rutas optimizadas por sombra | `@Ouyang` |
| Actualizar documentación, implementar búsqueda de aparcamientos con sombra (HU-17) y corregir errores de simulación solar (HU-06) | `@Jose` |
| Actualizar documentación del proyecto | `@Galileo` |

**Evolución y cierre:** 
Gracias a la experiencia acumulada, a la resolución prioritaria de los bugs pendientes y a este nuevo *workflow* de auto-organización maduro, las estimaciones de tamaño de las HUs fueron muy precisas y pudimos completarlas con éxito dentro del tiempo planificado. Esto demostró que la planificación había evolucionado desde la improvisación inicial hasta una gestión ágil, realista y equilibrada del tiempo, los recursos y el reparto de responsabilidades.

### 2.6. Product Backlog
*(Trazabilidad completa de la evolución del Product Backlog: qué historias entraron, cuáles salieron, qué modificaciones sufrieron y qué motivó cada cambio).*

| Versión / Momento | ID Historia | Acción (Añadida / Modificada / Eliminada) | Motivo del cambio |
| :--- | :--- | :--- | :--- |
| Inicio / Sprint 1 | HU-01 | Añadida | Requisito inicial del cliente |
| Sprint 2 | HU-04 | Eliminada | Falta de tiempo / Cambio de alcance |

*(Incluir también enlaces o capturas del estado del Backlog en cada etapa).*

### 2.7. Sprint Backlog
*(Pegar el contenido de los Sprint Backlogs utilizados y relacionarlos explícitamente con lo acordado en su correspondiente Sprint Planning).*
* **Sprint 1 Backlog:** *(Tareas desglosadas y relación con el Planning 1)*
* **Sprint 2 Backlog:** *(Tareas desglosadas y relación con el Planning 2)*
* **Sprint N Backlog:** *(Tareas desglosadas y relación con el Planning N)*

### 2.8. Descripción del contenido del repositorio en GitHub

**[Repository (Repositorio)](https://github.com/jolara04-svg/Buscador_Sombras):**
- Centralización del [código fuente del proyecto](https://github.com/jolara04-svg/Buscador_Sombras/tree/main).
- Organización del [frontend](https://github.com/jolara04-svg/Buscador_Sombras/tree/main/mobile-app), [backend](https://github.com/jolara04-svg/Buscador_Sombras/tree/main/backend) y pruebas unitarias ([aplicación](https://github.com/jolara04-svg/Buscador_Sombras/tree/main/mobile-app/tests) y [servidor](https://github.com/jolara04-svg/Buscador_Sombras/tree/main/backend/test)).
- Trabajo cooperativo entre todos y uso del control de versiones, aunque con un máximo de [2 ramas simultáneas](https://github.com/jolara04-svg/Buscador_Sombras/branches).

**[GitHub Wiki](https://github.com/jolara04-svg/Buscador_Sombras/wiki):**
- Centralización de la [documentación del proyecto](https://github.com/jolara04-svg/Buscador_Sombras/wiki/_pages).
- Definición de los [roles y responsabilidades del equipo](https://github.com/jolara04-svg/Buscador_Sombras/wiki#equipo-y-roles).
- Documentación del [Product Backlog](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Backlog-de-producto) y las [historias de usuario](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Historias-de-usuario).
- Registro de las Planning, Reviews y Retrospectives de cada sprint ([Sprint 1](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Sprint-1), [Sprint 2](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Sprint-2), [Sprint 3](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Sprint-3), [Sprint 4](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Sprint-4) y [Sprint 5](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Sprint-5)).
- [Gestión de riesgos](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Riesgos) y documentación técnica ([funciones y API](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Documentaci%C3%B3n-t%C3%A9cnica-Clasificaci%C3%B3n-de-Funciones-y-API) y [addon nativo](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Documentaci%C3%B3n-t%C3%A9cnica-Addon-nativo)).
- [Historias de usuario expandidas](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Historias-de-usuario).
- Definición de la [Definition of Done (DoD)](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Definition-of-Done).

**[GitHub Issues](https://github.com/jolara04-svg/Buscador_Sombras/issues?q=is%3Aissue):**
- Representación de las historias de usuario como elementos de trabajo ([ejemplo de la HU-15](https://github.com/jolara04-svg/Buscador_Sombras/issues/15)).
- [Asignación de responsabilidades a los integrantes](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Sprint-5).
- Seguimiento del estado de las funcionalidades ([abiertas](https://github.com/jolara04-svg/Buscador_Sombras/issues?q=is%3Aissue+is%3Aopen) y [cerradas](https://github.com/jolara04-svg/Buscador_Sombras/issues?q=is%3Aissue+is%3Aclosed)).
- Vinculación entre las historias de usuario, su [implementación](https://github.com/jolara04-svg/Buscador_Sombras/commit/f27a97dda8adea8a5416be8818c361efba4a111c) y cuando se consideran [done](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Definition-of-Done).

**[GitHub Projects (Tablero Kanban)](https://github.com/users/jolara04-svg/projects/2):**
- Visualización del [estado general del proyecto](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Backlog-de-producto).
- Organización y seguimiento de las tareas de cada sprint.
- Identificación del trabajo pendiente, en desarrollo y terminado.
- Apoyo a la [planificación y coordinación del equipo](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Memoria#25-sprint-plannings).

**[Commits](https://github.com/jolara04-svg/Buscador_Sombras/commits/main/):**
- Registro incremental de los cambios realizados.
- Identificación de las [aportaciones individuales](https://github.com/jolara04-svg/Buscador_Sombras/graphs/contributors).
- Seguimiento de la evolución técnica del producto.
- Consulta de [versiones anteriores](https://github.com/jolara04-svg/Buscador_Sombras/tree/0ac4d3dc61d869b5472a3f4c63d95b9e5386f10f) para hacer regresión si una nueva funcionalidad o implementación no nos convence.

**[Branches (Ramas)](https://github.com/jolara04-svg/Buscador_Sombras/branches):**
- Desarrollo independiente de funcionalidades ([Claude-3d-Webgl](https://github.com/jolara04-svg/Buscador_Sombras/tree/Claude-3d-Webgl)).
- Trabajo simultáneo entre distintos integrantes.
- Prevención de conflictos al integrar modificaciones, aunque su utilización fue escasa y no siempre fue sistemática.

**[Pull requests](https://github.com/jolara04-svg/Buscador_Sombras/pulls?q=is%3Apr):**
- Trabajamos principalmente en la rama [`main`](https://github.com/jolara04-svg/Buscador_Sombras/tree/main) y decidimos no utilizar pull requests. Nuestro proyecto tenía estructura lineal, por capas, es decir, si no terminas la primera capa no puedes empezar la siguiente ya que necesitas que la anterior funcione, por eso no nos hemos encontrado en la necesidad de hacer pull requests.
- En compensación con eso, hacíamos [pruebas](https://github.com/jolara04-svg/Buscador_Sombras/blob/main/TESTING.txt) de errores y posibles mejoras en todas las nuevas capas que íbamos añadiendo y cada integrante del equipo trabajaba en una funcionalidad aparte de esa misma capa.


---

## 3. Otras tareas de gestión del proyecto

### 3.1. Gestión de Riesgos
* **Metodología de seguimiento:** 

En todos los sprints, a excepción del primero, a alguien del equipo se le asignó la tarea de pensar en posibles riesgos, junto a su probabilidad e impacto y una breve propuesta a medida de mitigación. 

Los riesgos más significativos fueron recogidos en la página [*Riesgos*](Riesgos) de la wiki, junto con aquellos señalados durante las RTFs.

Según la página de riesgos, el procedimiento de gestión es el siguiente:

> 1. En cada Planning, revisar los riesgos activos que afectan a las historias seleccionadas y asignar un responsable nominal.
> 2. Para cada riesgo que se acepte en el sprint, confirmar probabilidad, impacto, señal de activación, acción preventiva y contingencia.
> 3. Durante el sprint, el responsable actualiza el estado y registra cualquier activación con fecha y enlace a issue, prueba o commit.
> 4. En la Review, documentar si el riesgo ocurrió y qué evidencia muestra el resultado.
> 5. En la Retrospective, decidir si el riesgo sigue abierto, se mitiga, se acepta temporalmente o se cierra. Un riesgo solo se cierra con evidencia verificable.
> 6. No reciclar IDs. Si el tipo de riesgo cambia, crear un ID nuevo y enlazarlo con el anterior.

* **Tabla y análisis de riesgos:**

| ID | Riesgo | Gravedad y Justificación | Probabilidad y Justificación | Impacto y Justificación | Plan de Acción / Contingencia | ¿Se materializó? / Seguimiento |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| RSK-01 | El addon C/Python/OpenGL puede fallar en una instalación limpia, en Linux sin pantalla o al mover el proyecto. El código usa pygame.display.set_mode y deriva rutas de `__FILE__`. | Intolerable: Probabilidad alta e impacto crítico. | Alta: Este riesgo se materializa en el momento en el que se mueva algo de sitio o cambien las condiciones de contorno | Crítico: Inhabilita una de las funciones importantes. | Desactivar la recomendación de ruta sombreada y ofrecer solo una ruta rápida si está disponible, mostrando el motivo. No declarar el motor portable. | No se ha materializado. |
| RSK-02 | La vista `ShadowMap.tsx` usa elementos HTML y un ciclo WebGL no adaptado al render nativo. Puede cerrar la app en Android/iOS. | Intolerable: Probabilidad alta e impacto crítico. | Alta: No es esperable que algo no adaptado a móviles funcione correctamente en éstos. | Crítico: SombrApp se ha planteado como una aplicación para móviles, y la materialización de este riesgo recortaría gravemente la funcionalidad o imposibilitaría su normal funcionamiento. | Ocultar temporalmente esa vista nativa y mantener la vista 2D básica con un mensaje claro. | No se ha materializado. |
| RSK-03 | La fecha/hora solar y la consulta por punto pueden producir una clasificación incorrecta. `calculateSunPosition` usa getters locales y `buildShadowTimeline` no recibe actualmente una máscara geométrica desde su llamador principal. | Alta: Probabilidad alta e imacto alto | Alta: No sabemos cómo gestiona las fechas. | Alto: Afecta gravemente a una funcionalidad no esencial. | Etiquetar la consulta como experimental y devolver «Sombra no calculable» cuando no exista geometría verificada. | No se ha materializado explícitamente. |
| RSK-04 | Cobertura incompleta de chunks/grafo produce rutas desconocidas o 422 fuera de la zona cubierta. | Alta: Probabilidad alta e impacto alto. | Alta | Alto: Puede producir que se calculen mal las rutas o las sombras, afectando gravemente a la experiencia de usuario. | Ofrecer la ruta rápida solo si es válida y señalar el área o tramo sin cobertura. No presentar lo desconocido como exposición solar. | No se ha materializado. |
| RSK-05 | La disponibilidad de aparcamiento se deriva de solicitudes acumuladas, no de observaciones fiables de ocupación. El POST acepta IDs arbitrarios y persiste de forma síncrona. | Alta: Probabilidad alta e impacto alto | Alta: No tenemos usuarios para que funcione. | Alto: La funcionalidad no se tiene por que devuelve basura. | Etiquetar la consulta como experimental y devolver «Sombra no calculable» cuando no exista geometría verificada. | No se ha materializado. |
| RSK-06 | Un bloqueo único del cliente nativo puede rechazar peticiones concurrentes y ocultar errores de diagnóstico. | Medio: Probabilidad media e impacto alto. | Media: Es algo que no debería pasar, pero que no es descabellado que pase | Alto: Los errores asociados aparentan ser complicados de arreglar. | Reintento controlado o respuesta explícita de servicio ocupado. No mantener una petición cliente cancelada como si hubiera cancelado el proceso servidor. | No se ha materializado. |
| RSK-07 | La app móvil puede ignorar la URL configurada del backend en las operaciones de parking, y quedarse apuntando a localhost:3000. | Alta: Probabilidad alta e impacto alto. | Alta: Ya hemos tenido problemas con la versión móvil y localhost. | Alto: Se produce una pérdida de funcionalidad no esencial. | Mostrar URL y causa de conexión en el error, sin borrar datos de la pantalla ni registrar una solicitud falsa. | No se ha materializado. |
| RSK-08 | Errores de orientación, falta de datos o diferencia entre edificios y árboles pueden producir sombras o rutas engañosas. | Media: Probabilidad media e impacto alto. | Media: Es un error perfectamente posible. | Alto: Las rutas, una parte importante de la funcionalidad, estará mal. | Desactivar la capa o ruta cuya precisión no esté verificada y mostrar una advertencia localizada. | Nos lo han señalado en las RTFs, y explica un par de cosas. |
| RSK-09 | La documentación, las issues y el trabajo de sprint pueden desincronizarse, haciendo que una issue cerrada se interprete como aceptación. | Alta: Probabilidad alta e impacto medio. | Alta: Al haber que tocar en varios sitios, la probabilidad de un despiste aumenta considerablemente. | Medio: No es un arreglo particularmente difícil. | Reconciliar backlog e issues antes de la Review y publicar las diferencias como pendientes, sin reescribir los cierres históricos. |
| RSK-10 | La dependencia de fuentes externas, CDNs o datos geoespaciales incompletos puede degradar el mapa y la búsqueda. | Media: Probabilidad media e impacto medio. | Media | Medio: Se degrada la calidad del servicio, pero no gravemente. | Servir la última copia local conocida, mostrar su fecha y permitir reintentar la actualización. | No se ha materializado. |

### 3.2. Revisiones Técnicas Formales (RTF)
* **RTFs realizadas a otros grupos:**
  * *Preparación y metodología seguida para auditar el proyecto del otro grupo.*
    Para la realización de las RTFs, se ha ejectuado el código del otro grupo, y se ha escogido, bajo el criterio del equipo revisor, que partes revisar más a fondo, tanto del código como de la documentación. Se han revisado dichas partes y se han comunicado los fallos encontrados al otro grupo.
    + Grupo 1: 
      Se hicieron pruebas del código, buscando discrepancias entre la funcionalidad descrita por las historias de usuario cerradas y la funcionalidad real. Éstas fueron expuestas ante el equipo revisado y recopiladas en el acta. Tabién se revisaron las historias de usuario por sí mismas.
    + Grupo 8: 
      El encargado de la revisión enfermó e hizo lo que pudo. Se revisó la documentación de los sprints y los riesgos, y se expuso lo encontrado en la reunión presencial.
  * *Enlace o anexo con el documento completo de las RTFs realizadas.*
    + Grupo 1: <https://github.com/jolara04-svg/Buscador_Sombras/blob/main/docs/RTFs/Acta_revision_tecnica_SaludOS_v2%20(1).pdf>
    + Grupo 8: <https://github.com/jolara04-svg/Buscador_Sombras/blob/main/docs/RTFs/Acta-Revision-Grupo-8.pdf>
* **RTFs recibidas de otros grupos:**
  * *Análisis de los defectos/mejoras detectados por los revisores.*
    Se nos ha revisado tanto la documentación como el código. En el aspecto de documentación, destaca:
    + README desactualizado e información dispersa: En el momento de la realización de las RTFs, el README no estaba actualizado y la información importante estaba desperdigada por todo el repositorio.
    + Backlog incompleto: Faltaban las estimaciones de muchas historias de usuario.
    + Enlaces a un repositorio antiguo.
  * *Acciones correctivas llevadas a cabo en nuestro proyecto.*
    + Se han arreglado los enlaces al repositorio antiguo.
    + Se ha actualizado el README para explicar mejor la instalación.
    + Se han documentado los requisitos del addon nativo.
    + Cuando faltan datos de aparcamiento, se muestra un mensaje de error.
    + Se ha actualizado la documentación, tanto técnica como de Scrum.
    + Se ha actualizado el backlog.
    + Se han retirado los elementos de la plantilla del *frontend*
    + Se ha eliminado el `print` que volcaba la matriz de `shader.py`.
  * *Enlace o anexo con el documento completo de las RTFs recibidas.*
    + Grupo 5: <https://github.com/jolara04-svg/Buscador_Sombras/blob/main/docs/RTFs/Revision_SombrApp2.0.pdf>
    + Grupo 6: <https://github.com/jolara04-svg/Buscador_Sombras/blob/main/docs/RTFs/Informe_RTF_Buscador_de_Sombras.pdf>
---

## 4. Código y Pruebas

### 4.1. Arquitectura y estado del código

El código fuente se organiza en dos módulos principales:

- **`backend/`**: servidor Node.js + Express. Contiene `server.js` (API REST, manifiestos y tiles 3D), `extract-places.js` (extracción de lugares de OpenStreetMap), `bajachunks.py` (descarga/procesado de chunks) y las carpetas:
  - `experiments/`: prototipos de enrutamiento con sombras (`compact-routing.mjs`, `rolling-routing.mjs`, `routing.mjs`, `core.mjs`, etc.).
  - `routing/`: servicios de cálculo de rutas y adaptadores (`route-service.mjs`, `coordinate-routes.mjs`, `snap-points.mjs`, `victor-adapter.mjs`, `victor-worker.cjs`, `routes.cjs`).
  - `scripts/`: scripts auxiliares (`python-config.cjs`).
  - `shaders/`: addon nativo C++ para cálculo de sombras (`binding.gyp`, `src/`, `lib/binding.js`, `test/test.js`).
  - `test/`: pruebas unitarias e integración del backend.

- **`mobile-app/`**: aplicación React Native (Expo) con TypeScript. Contiene:
  - `src/app/`: pantallas y enrutado con Expo Router.
  - `src/components/`: componentes visuales y lógica de negocio (mapas 2D, visor 3D, sombras, chunks).
  - `src/constants/`: configuración y constantes.
  - `src/hooks/`: hooks personalizados de React.
  - `src/types/`: definiciones de tipos TypeScript.
  - `scripts/`: scripts auxiliares de prueba (`test-chunk-stream.cjs`, `test-map-gesture.cjs`, `test-shadow-map.cjs`).
  - `tests/`: pruebas unitarias de la app móvil.

En la raíz del proyecto se incluyen `README.md`, `LICENSE`, `.gitignore`, `TESTING.txt` y documentación de apoyo (`ACLARACION.md`, `README CAMBIOS VICTOR.md`). Las notas de ejecución de pruebas se recogen en `TESTING.txt`.

**Estado de compilación y funcionamiento:**  
La entrega final se realiza mediante una **Release en GitHub** sobre la rama `main` con el tag `v1.0.0`.  
**Enlace a la Release:** *[pendiente de crear y enlazar; ver también 1. Introducción]*.  
**Verificación de compilación TypeScript:** *`npx tsc --noEmit` en `mobile-app` — sin errores*.  
**Verificación de arranque:** backend (`node server.js`) y app (`npx expo start -c`) — *arranca correctamente*.
**Limitación importante:** durante el desarrollo, la validación funcional se realizó principalmente sobre la **versión web** de la aplicación. La ejecución en **dispositivo móvil** (Expo Go / Android) requería cambios adicionales (build de desarrollo, adaptación de `expo-gl`/WebView y de la vista `ShadowMap` nativa) que no se completaron antes de la entrega. Por tanto, la versión móvil **no debe considerarse validada** en esta Release.

---

### 4.2. Pruebas Unitarias (Unit Testing)

#### 4.2.1. Herramienta/Framework utilizado

Se ha utilizado **`node:test`** junto con **`node:assert/strict`**, el framework de pruebas nativo de Node.js. La elección se justifica por:

- No requiere dependencias externas ni configuración adicional.
- Es coherente con el stack del proyecto (Node.js).
- Permite ejecutar los tests con un comando simple: `node --test`.
- Es rápido y suficiente para el alcance del proyecto.

Además, para probar módulos TypeScript de `mobile-app` sin montar React Native, varios tests transpilan el archivo `.ts` en memoria con `typescript` (`ts.transpileModule`) y cargan el módulo resultante. Para las pruebas de integración HTTP del backend se usa Express y un servidor temporal; para las pruebas de geometría y materiales 3D se usa Three.js.

#### 4.2.2. Diseño y cobertura

Siguiendo los apuntes de la asignatura, se ha tomado como unidad de prueba la **unidad de programa** compilable más pequeña: en el backend, funciones y módulos de enrutamiento y sombras; en `mobile-app`, funciones, clases y algunos componentes con lógica de estado. El diseño se ha centrado en esas unidades de programa, no en los componentes visuales. La cobertura es **cualitativa**: se cubre la lógica matemática, de estado, de enrutamiento y de API; no se cubren los componentes gráficos de React Native ni las pruebas E2E. No se midió un porcentaje de cobertura con una herramienta dedicada.

**Unidades cubiertas:**

- **Enrutamiento y grafos:** `createCompactRouter`, `createRouteService`, `createRollingPlanner`, `createVictorRouteService`, `createNativeRouteClient`, `installVictorRoutes`, `dijkstra`, `makeAdjacency`, `evaluateEdge`, `maskAt`, `atlasAt`, `snapRoutePoints`, `validateRouteRequest`, `buildGraph`, `combineShadowSources`, `unproject`, `victorAngles`.
- **Servidor y API:** endpoints `/manifest`, `/manifest/trees`, `/tiles`, `/chunk`, `/api/search`, `/api/routes`, `/api/parkings` y `/api/parkings/:id/request`; persistencia en `parking_stats.json`.
- **Addon nativo C++:** `shadowcalc.initialize`, `shadowcalc.isInitialized`.
- **Proyección y viewport de sombras:** `mercator`, `chunkReference`, `shadowTilesForViewport`, `getShadowCastMatrix`, `sourceOpacity`.
- **Lógica móvil:** `ChunkStream`, `getChunkMarkerKey`, `getMapGesture`, `calculateSunPosition`, `buildShadowTimeline`, `seasonal-solar`, `ESTACIONES`, `fechaRepresentativaDeEstacion`, `estacionDeFecha`, `formatearFechaLocal`, `shadow-map-projection`, `shadersSombras`, `shadow-settings`, `route-api`, `route-comparison`, `route-map-overlay`, `buildRouteRequest`, `fetchRoute`, `routeOverlayScript`, `routeComparisonText`, `formatSelectedPoint`, `formatIntervalDuration`, `formatQueryDate`, `intervalColor` y la pantalla principal `src/app/index.tsx` (UI simulada).
- **Helper de integración:** `backend/test/server-launcher.js` (no es una unidad de prueba, sino un auxiliar que levanta el servidor en un puerto dinámico).

**Funcionalidades cubiertas:**

- Cálculo de posición solar y simulación astronómica (solsticios, equinoccios, hemisferios, ecuador) (HU-05, HU-06).
- Franjas de sombra y líneas temporales (HU-08, HU-09).
- Estacionalidad (HU-10) y opacidad de capas (HU-07, HU-08).
- Enrutamiento óptimo ponderado por sombra y distancia, con validación de peticiones y adaptador Victor (HU-13, HU-14, HU-15).
- Consulta de aparcamientos cercanos (HU-17) y registro/conteo de consultas con persistencia en `parking_stats.json` (HU-18).
- Carga, deduplicación y desalojo de chunks 3D (HU-02, HU-03.2).
- Gestos táctiles del mapa (HU-03.1, HU-03.2).
- Búsqueda de lugares y selección de origen/destino en UI simulada (HU-11, HU-12).

**Tabla resumen de archivos de test:**

| Archivo de test | Herramienta | Unidad/componente | Funcionalidad cubierta | Tipo |
| :--- | :--- | :--- | :--- | :--- |
| `backend/test/compact-routing.test.js` | `node:test` | `createCompactRouter`, `makeAdjacency`, `dijkstra` | Enrutamiento CSR y comparación con Dijkstra (HU-13, HU-14) | Unitaria |
| `backend/test/coordinate-routing.test.js` | `node:test` | `createRouteService`, `snapRoutePoints`, `validateRouteRequest` | Rutas por coordenadas, caché, cobertura, snap points (HU-13, HU-14, HU-15) | Unitaria |
| `backend/test/rolling-routing.test.js` | `node:test` | `createRollingPlanner` | Planificación temporal deslizante (HU-14, HU-15) | Unitaria |
| `backend/test/server.test.js` | `node:test` + Express | Endpoints API | `/manifest`, `/manifest/trees`, `/tiles`, `/chunk`, `/api/search`, `/api/routes`, `/api/parkings` | Integración HTTP |
| `backend/test/parking-hu17.test.js` | `node:test` + Express | Endpoint `/api/parkings` | Consulta de aparcamientos cercanos: ordenación por distancia, filtrado por radio, validación de coordenadas, límite de 30 resultados (HU-17) | Integración HTTP |
| `backend/test/parking-hu18.test.js` | `node:test` + Express + FS | Endpoint `POST /api/parkings/:id/request` | Registro y conteo de consultas de aparcamiento por hora, persistencia en `parking_stats.json`, validación de IDs (HU-18) | Integración HTTP / FS |
| `backend/test/server-launcher.js` | `node:net`, `node:http` | Reasignación de puertos | Lanzamiento de servidor Express en puerto dinámico para los tests de integración de parkings | Helper / auxiliar (no es test; 0 pruebas) |
| `backend/test/shadow-routing.test.js` | `node:test` | `maskAt`, `atlasAt`, `evaluateEdge`, `dijkstra`, `buildGraph`, `combineShadowSources` | Sombras, atlas, Dijkstra (HU-07, HU-14) | Unitaria |
| `backend/test/victor-routing.test.js` | `node:test` | `createVictorRouteService`, `createNativeRouteClient`, `installVictorRoutes` | Adaptador Victor, proceso nativo, HTTP (HU-14, HU-15) | Unitaria |
| `backend/shaders/test/test.js` | `node:test` | `shadowcalc` (addon C++) | Inicialización, argumentos, errores nativos (HU-07) | Unitaria |
| `mobile-app/tests/chunk-stream.test.cjs` | `node:test` | `ChunkStream`, `getChunkMarkerKey` | Carga, deduplicación, desalojo, capas (HU-02, HU-03.2) | Unitaria |
| `mobile-app/tests/map-gesture.test.cjs` | `node:test` | `getMapGesture` | Gestos táctiles (HU-03.1, HU-03.2) | Unitaria |
| `mobile-app/tests/point-shadow-query.test.cjs` | `node:test` | `calculateSunPosition`, `buildShadowTimeline` | Posición solar, franjas, formato (HU-05, HU-08, HU-09) | Unitaria |
| `mobile-app/tests/point-shadow-view-model.test.cjs` | `node:test` | View model de punto | Formato de fecha, duración y etiquetas (HU-09) | Unitaria |
| `mobile-app/tests/route-calculation.test.cjs` | `node:test` | `route-api`, `route-comparison`, `route-map-overlay` | Rutas, comparación, overlay (HU-13, HU-14, HU-15) | Unitaria |
| `mobile-app/tests/route-selection.test.cjs` | `node:test` | `src/app/index.tsx` | Selección destino/origen, GPS, búsqueda, respuestas fuera de orden (HU-11, HU-12) | UI simulada |
| `mobile-app/tests/seasonal-solar.test.cjs` | `node:test` | `seasonal-solar.ts` | Estaciones, fechas, menú, matrices de sombra (HU-10) | Unitaria |
| `mobile-app/tests/shadow-map.test.cjs` | `node:test` | `shadow-map-projection`, `shadersSombras`, `shadow-settings`, `shadow-map-sources` | Proyección, viewport, materiales, opacidad (HU-07, HU-08) | Unitaria |
| `mobile-app/tests/solar-simulation.test.cjs` | `node:test` | `calculateSunPosition` | Cálculo solar (5 casos de caja blanca) (HU-05, HU-06) | Unitaria |

**No cubierto y limitaciones:**

- Componentes gráficos de React Native y UI visual (`Mapa2D.tsx`, `AppTabs`, pantallas de Expo Router distintas de `index.tsx`). Esto es coherente con el riesgo **RSK-02** de la [sección 3.1.](#31-gestión-de-riesgos)
- Three.js con `expo-gl` en hardware real.
- Pruebas E2E de frontend + backend + datos.
- La ejecución en dispositivo móvil real (Expo Go/Android/iOS) no se validó completamente. El desarrollo y las pruebas funcionales se centraron en la versión web; la versión móvil requiere una build de desarrollo y adaptaciones adicionales (por ejemplo, en `ShadowMap` nativo y en la carga de chunks con `expo-gl`). Esto es coherente con el riesgo **RSK-02** de la sección 3.1.

#### 4.2.3. Modo de empleo en el desarrollo

Los tests se ejecutan manualmente, con `node --test`, en cada carpeta:

```powershell
cd backend
node --test test/*.test.js

cd mobile-app
node --test tests/*.test.cjs

cd backend/shaders
node --napi-modules test/test.js
```

**Evidencia de ejecución:**

- **Backend:** 63 pruebas, 63 superadas, 0 fallos, ~631 ms.
- **Mobile-app:** 60 pruebas, 60 superadas, 0 fallos, ~1.062 ms.
- **Shaders:** 9 pruebas, 9 superadas, 0 fallos.
- **Total ejecutado y superado:** 132 pruebas (63 backend + 60 mobile-app + 9 shaders).

**Cuándo se ejecutaban:**

- Antes de commits que tocaban lógica solar, sombras, chunks, rutas o la pantalla principal.
- Como comprobación de que los cambios no rompían funcionalidades ya existentes (por ejemplo, al ajustar los frames fijos de la simulación solar o al modificar `ShadowMap`), volviendo a ejecutar los tests que ya estaban escritos.
- No había un sistema automático que ejecutara las comprobaciones cada vez que se subía código a GitHub. Cada miembro del equipo ejecutaba los tests, la comprobación de tipos (`npx tsc --noEmit`) y el lint en su propio ordenador antes de hacer un commit importante.

**Evidencias visuales:** 

![Tests backend 1](https://github.com/jolara04-svg/Buscador_Sombras/raw/main/docs/evidencias/tests-backend1.jpg)

*Figura 1. `node --test test/*.test.js` (primera parte)*

![Tests backend 2](https://github.com/jolara04-svg/Buscador_Sombras/raw/main/docs/evidencias/tests-backend2.jpg)

*Figura 2. `node --test test/*.test.js` en backend: 63 pruebas, 63 superadas.*

![Tests mobile-app 1](https://github.com/jolara04-svg/Buscador_Sombras/raw/main/docs/evidencias/tests-mobile1.jpg)

*Figura 3. `node --test tests/*.test.cjs` en mobile-app (primera parte)*

![Tests mobile-app 2](https://github.com/jolara04-svg/Buscador_Sombras/raw/main/docs/evidencias/tests-mobile2.jpg)

*Figura 4. `node --test tests/*.test.cjs` en mobile-app: 60 pruebas, 60 superadas.*

![Tests shaders](https://github.com/jolara04-svg/Buscador_Sombras/raw/main/docs/evidencias/tests-shaders.jpg)

*Figura 5. `node --napi-modules test/test.js` en backend/shaders: 9 pruebas, 9 superadas.*


---

#### 4.2.4. Estrategia de creación y utilización

- Los tests se introdujeron en el **Sprint 3**, tras la sugerencia del profesor de incorporar pruebas unitarias al flujo de desarrollo. 
- Inicialmente se centralizaron en una persona; tras la **Review** se corrigió el enfoque: **cada desarrollador debe implementar las pruebas de la funcionalidad que desarrolla** (ver [2.5.3](#253-sprint-3-productividad-y-adaptación-al-cambio)).
- Los tests se escribieron inicialmente de forma aislada, uno por unidad. Cuando el código se modificaba o refactorizaba, se volvían a ejecutar los tests existentes para comprobar que no se había roto nada; además, se añadían casos nuevos cuando aparecían errores (por ejemplo, en la simulación solar, los parkings o las rutas). 
- No se siguió TDD (Test-Driven Development, desarrollo guiado por pruebas) de forma estricta: en la mayoría de los casos los tests se escribieron después de implementar la funcionalidad.
- **Definition of Done (DoD):** aunque no se formalizó una DoD única hasta las fases finales, las pruebas se integraron como criterio de cierre implícito: una funcionalidad no se consideraba terminada si los tests existentes no pasaban o si no se había añadido al menos una prueba para la nueva función crítica. Ejemplos:
  - HU-06 (simulación solar): se consideró terminada cuando los tests de `solar-simulation.test.cjs` pasaron en verde.
  - Corrección de bugs de la simulación (Sprint 5): los tests existentes sirvieron para verificar que los cambios en el reinicio de estado y en los frames no rompían el cálculo solar.
- **Nota sobre la RTF (M-05):** la retrospectiva del Sprint 3 decía que al final del sprint todavía no había pruebas; sin embargo, el commit `03aad80` demuestra que se incorporaron el 2/11/2026, antes del cierre del 3/11/2026. Esta sección aclara esa discrepancia (ver [3.2](#32-revisiones-técnicas-formales-rtf), RTF recibida).

---

### 5. Uso de IA Generativa

En este apartado se detalla cómo el equipo ha integrado la Inteligencia Artificial Generativa (IA) a lo largo del ciclo de vida del proyecto. La IA no ha sido utilizada como un mero sustituto del programador, sino como un copiloto que nos ha permitido acelerar el desarrollo, mejorar la documentación y debatir decisiones arquitectónicas, manteniendo siempre una revisión humana exhaustiva.

#### 5.1. Herramientas utilizadas y enfoque general

A lo largo del cuatrimestre, el equipo ha experimentado con diversas herramientas para maximizar la productividad y gestionar los límites de cuota (tokens). Las herramientas principales han sido:
*   **Jcode (con GPT), Codex (GPT-4) y Claude Code**: Utilizados para la generación de código y la discusión de implementaciones.
*   **Gemini CLI / Gemini Pro Web**: Utilizados para la implementación de código, refactorización y análisis de errores complejos.
*   **DeepSeek**: Empleado como asistente de conversación para la mejora de la redacción documental, discusión de ideas y refinamiento de *prompts*.

**Modos de empleo principales:**
1.  **Para Documentación**: Se le proporcionaba a la IA el contenido bruto y la proto-estructura de las secciones (como esta sección o la de los Sprint Plannings), y se le pedía que mejorara la redacción, la cohesión y la claridad expositiva. También se utilizó para hacer *brainstorming* de riesgos.
2.  **Para el Código**: Se empleaba la IA para implementar las funcionalidades de las HUs y sus subtareas. Al principio se solicitaba que el código incluyera comentarios explicativos. Dependiendo del miembro del equipo, se configuraba la herramienta para que pidiera aprobación del *diff* (revisión manual) o se le daba vía libre.
3.  **Para Discusión y Optimización**: Se mantenían conversaciones con la IA para discutir cómo organizar ciertas funcionalidades, cómo optimizar algoritmos complejos o para validar si una decisión de gestión era correcta.

#### 5.2. Evolución del Prompt Engineering

Al inicio del proyecto, los *prompts* eran ambiguos. Esto provocaba que la IA se perdiera leyendo archivos innecesarios, entrara en bucles o generara código incorrecto (como poner los chunks rotados o invertidos). 

A lo largo de los sprints, el equipo maduró en la creación de *prompts* aplicando las siguientes técnicas:
*   **Uso de IAs para mejorar el prompt**: Usar herramientas como DeepSeek o ChatGPT en modo conversación para discutir y refinar el *prompt* antes de enviárselo a la IA generadora de código (como Gemini CLI), evitando gastar tokens de manera innecesaria.
*   **Acotar el contexto**: Indicar explícitamente qué archivos debía leer y cuáles ignorar.
*   **Definir los archivos a modificar**: Indicar exactamente qué funciones o archivos debía tocar y cuáles no.

**Ejemplo de *Prompt* Refinado (Contexto: Implementación del backend de parkings):**
> *"Vamos a implementar la funcionalidad de aparcamiento. REGLAS ESTRICTAS: 1. Lee ÚNICAMENTE backend/extract-places.js y backend/server.js. 2. NO modifiques nada del frontend. 3. NO toques los endpoints de chunks 3D existentes. 4. Muéstrame el plan y el diff antes de aplicar cambios. TAREA: Añade el filtro `amenity=parking` en Overpass..."*

#### 5.3. Retos enfrentados y soluciones

El uso intensivo de IA presentó cuatro desafíos fundamentales que tuvimos que gestionar como equipo:

1.  **Comprensión del código (Caja Negra)**: Entender a nivel macro (meta) qué estaba haciendo la IA para poder depurar errores y defender el código.
    *   *Solución*: Configuramos las herramientas (Gemini CLI, Jcode) para que pidieran confirmación de cada *diff* antes de aplicarlo. Además, tras una sugerencia del profesor, empezamos a exigir en cada *prompt* que la IA incluyera comentarios explicativos en cada bloque de código.
2.  **Ritmo de desarrollo y adaptación**: El uso de IA imprimía un ritmo de programación tan alto que resultaba abrumador para el miembro del equipo que era más reticente a su uso.
3.  **Alucinaciones de la IA**: En ocasiones, el modelo inventaba funciones, rompía código existente o proponía soluciones que generaban nuevos bugs (como el colapso del WebGL por intentar renderizar demasiados chunks).
    *   *Solución*: Implementación de *prompts* más restrictivos, revisión cuidadosa de los *diffs* y uso de la IA para diagnosticar los errores que ella misma (u otros modelos) habían causado.
4.  **Gestión de tokens y cuotas**: La limitación de peticiones en las cuentas gratuitas o la gestión de suscripciones de pago fue un cuello de botella.
    *   *Solución*: Uso de técnicas de *prompt engineering* eficientes (enviar solo el archivo estrictamente necesario), combinado con la creación de varias cuentas para tener respaldo si se agotaba la cuota de un proveedor.

#### 5.4. Contribución individual en el uso de IA

A continuación, cada miembro del equipo detalla cómo ha integrado la IA en su flujo de trabajo personal.

**Galileo (Product Owner)**
*[Espacio para que Galileo añada su experiencia: ej. uso de IA para la definición de la visión del producto, creación de los primeros prompts para el visor 3D, etc.]*

**Ouyang (Scrum Master)**
Todo el código que he aportado a este proyecto fue generado con la IA, especialmente la parte de resolución de errores de compilación y visualización y el cálculo de las rutas más rápidas,  destacaría que con su ayuda, hemos podido avanzar mucho más rápido de lo que antes se había podido,  expandiendo un poco la idea de corrección de errores, he implementado la IA para que en base a mi lógica pueda encontrarme fallas, o posibles riesgos que no hallaos tenido en cuenta, o incluso cosas tan sencillas como inicializar nuestro proyecto. A la hora de utilizar Scrum y el criterio INVEST correctamente también me he basado un poco en ella para preguntarle situaciones concretas como deberíamos proceder teniendo en cuenta esta metodología como por ejemplo: Como organizarías la wiki para que muestre transparencia y simplicidad?

Mi *workflow* con el uso de la IA ha sido :

1. **Pensar en una idea de implementación:** Tener una idea en mente de lo que quiero conseguir que se implemente en mi proyecto y una estructura clara de cómo lo podría implementar. Una vez hecho eso preguntarle a la IA si esto era factible.
2. **Implementación:** Con la idea clara, se la describía a *Chatgpt* para que me escribiera ese código y me lo commitee a la carpeta local.
3. **Discusión de errores y posibles fallos:** Una vez, la nueva funcionalidad ya esté adaptada a nuestro programa y redactada, le pedía de nuevo a *Chatgpt* o a otra inteligencia artificial como *Claude* que se asegure de que no haya errores y lo ejecuto yo para probarlo. Si me sale algún error que no me esperaba, se lo comento de nuevo al GPT inicial que hizo el código y el error exacto que me aparecía y le ordena que me lo intente solucionar y leo un poco por encima porque surgió.

**Min:** En el proyecto he empleado la IA principalmente como apoyo para redactar y revisar documentación y gestión de riesgos, así como para debatir e implementar partes del código con *Jcode* (con *GPT*), manteniendo siempre una supervisión propia sobre el resultado.

Mi *workflow* con IA ha sido el siguiente:

1. **Redacción previa por mi cuenta:** Elaboraba inicialmente el contenido de documentación y de gestión de riesgos de forma autónoma, incluyendo aspectos como las historias de usuario (con sus criterios de evaluación, prioridad, tamaño, etc.).
2. **Revisión y corrección con *Gemini*:** Pasaba esos textos a *Gemini* para mejorar la coherencia, la ortografía, la gramática y la claridad de la redacción.
3. **Discusión, implementación y revisión de código con *Jcode* (*GPT*):** Para las funcionalidades de código en las que he trabajado con IA, primero consultaba y comentaba con *Jcode* (con *GPT*) las posibles formas de implementación hasta comprender la idea general. Una vez clara, le pedía que generara el código y después lo repasaba para comprobar que hacía realmente lo que yo quería y ajustar cualquier detalle si era necesario.

**José Manuel**: 
Más del 90% del código que he aportado al proyecto ha sido generado con asistencia de IA. Comencé utilizando *jcode* con GPT y posteriormente migré a *Gemini CLI* para la implementación en el código. Utilicé *DeepSeek* principalmente para consultar dudas de implementación y para mejorar la redacción y disposición de la documentación.

Mi *workflow* para el código consistía en:
1.  Comentar con DeepSeek la idea inicial de cómo pensaba implementar la funcionalidad, evaluando sus correcciones técnicas.
2.  Diseñar un *prompt* eficiente y pasárselo a DeepSeek para que me indicara cómo mejorarlo y si existía riesgo de que Gemini CLI se bloqueara.
3.  Enviar el *prompt* a Gemini CLI (a menudo pidiendo primero un plan sin modificar código) y aceptar o denegar los *diffs* propuestos.

Para la documentación, redactaba todas mis ideas y la proto-estructura de la sección, y le pedía a la IA que mejorara la redacción y la claridad.

**Víctor**
Yo apenas he utilizado la IA (de hecho, no tengo ni la suscripción gratuita). Por tanto, mi experiencia ha sido principalmente pegarme contra las IAs de los demás. En palabras de José:
> El uso de IA imprimía un ritmo de programación tan alto que resultaba abrumador para el miembro del equipo que era más reticente a su uso.

Sin IA, se tarda la vida en hacer las cosas (especialmente si estás escribiendo en C), por lo que los compañeros con IA me han metido prisa e inccluso llegaron a hacer mi parte (el trabajo de dos semanas) en poco tiempo. Mi experiencia con la IA ha sido guiar al compañero para no perder el conocimiento del poco código que sé lo que hace.

---

## 6. Descripción del trabajo realizado por cada miembro del grupo

### Miembro 1: Galileo García Herraiz
* **Rol(es) desempeñado(s):** *(Ej. Scrum Master / Desarrollador Backend)*
* **Contribución global al proyecto:** *(Valoración y resumen de su aportación al equipo).*
* **Contribución a la memoria:** *(Que parte de la memoria he realizado Usted)*

### Miembro 2: Ouyang Zhou Zhou
* **Rol(es) desempeñado(s):** Scrum Master y equipo de desarrollo.
* **Contribución global al proyecto:** 

  - **Cálculo de la ruta óptima (HU-14, HU-15).** Diseño e implementación del algoritmo de Dijkstra adaptado al cálculo de rutas peatonales, permitiendo priorizar la distancia, la sombra o un equilibrio entre ambas mediante un sistema de pesos con comparación del alternativas propuestas `RouteControls.tsx`, `route-api.ts` y `route-comparison.ts`.
  - **Integración con el módulo de sombras.** Integración del sistema de cálculo de sombras desarrollado por `Víctor` con el algoritmo de rutas, permitiendo calcular los metros de exposición solar de cada tramo.
  - **Optimización del rendimiento.** Mejora de la eficiencia del algoritmo mediante estructuras de datos compactas, reutilización de memoria, almacenamiento en caché y reducción de consultas innecesarias al módulo de sombras.
  - ** Mejora de la carga y navegación del mapa 3D.** Mejora del sistema de carga dinámica de fragmentos del mapa (`chunks`), gestión de elementos cercanos y adaptación de los gestos de desplazamiento, zoom e inclinación de la cámara.
  - **Corrección de errores en los mapas 2D y 3D.** Solución de problemas de alineación entre ambas vistas, errores de proyección y actualización de las sombras al modificar la posición solar..
  - **Corrección de errores generales de la aplicación.** Solución de incidencias relacionadas con peticiones duplicadas, resultados desactualizados del buscador, permisos de geolocalización, errores de conexión con el backend y reinicio del estado de la simulación solar.
  - **Corrección de errores en (HU-17, HU-18).** En base al código de `Jose` y `Min`se han corregido algunos errores relacionados con la detección de que no hay aparcamiento.
  - **Revisiones técnicas y documentación.** Análisis y corrección de las incidencias detectadas durante las revisiones técnicas, actualización del `README.md`, elaboración de `REVISIONES_TECNICAS.md` y documentación de las soluciones implementadas.
  - **Verificación general del proyecto.** Ejecución y comprobación de las suites de pruebas del proyecto, con un resultado final de 132 pruebas superadas (63 del backend, 60 del frontend y 9 de los shaders), además de la verificación de TypeScript y ESLint sin errores, especialmente durante el Sprint 6.

  **Gestión:**
  - **Issues:** He conectado las historias de usuario redactadas por `Min` al tablero e Issues, y movilizado las tareas y marcarlas como done si se terminan en un Sprint.
  - **Restrospective & Reviews:** He contribuido a la redacción de los retrospectives y reviews de los primeros sprints.
  - **Riesgos:** aportaciones puntuales en la redacción de posibles riesgos. 
  - **RTFs:**  He aportado a la realización del RTF a la app SaludOS  y redactado el acta, mientras que he recibido los cambios y modificado a última hora, los errores más grandes que nos han encontrado en las RTFs hacia nuestro proyecto.

* **Contribución a la memoria:** 
  - Sección 2.8: **Descripción del contenido del repositorio en GitHub.** (Cómo habéis usado Issues, Projects, Wiki, PRs).
  - Sección 2.3: **Sprint Reviews.** He copiado la info de los Sprints, y redactado la valoración general del progreso funcional.
  - Sección 2.4: **Sprint Retrospectives.**  He copiado la info de los Sprints, y redactado la valoración general de la integración entre desarrolladores y cómo ha evolucionado.

### Miembro: Min Guan

* **Rol(es) desempeñado(s):** Developer
  * **Código y funcionalidades:**
    * **Mapa con mi ubicación (HU-01):** integración de la geolocalización del usuario en el mapa (Sprint 3), gestionando la visualización de la posición actual sobre el mapa.
    * **Consulta de sombra por hora (HU-08):** implementación de la selección de una hora específica para mostrar el estado y las sombras correspondientes en el mapa en ese momento (Sprint 5).
    * **Consulta de sombra por punto (HU-09):** desarrollo del análisis de sombra para un punto seleccionado del mapa a lo largo de la franja horaria diurna, mostrando intervalos con hora local, estado y duración (Sprint 5).
    * **Evolución estacional de la sombra (HU-10):** incorporación del selector de estación (primavera, verano, otoño, invierno) para comparar la sombra en distintas estaciones y actualizar automáticamente la inclinación y posición del sol en el mapa (Sprint 5).
    * **Pruebas unitarias y apoyo en parkings:** creación y ejecución de pruebas unitarias para cada una de las historias de usuario desarrolladas (HU-01, HU-08, HU-09 y HU-10), además de la colaboración en el Sprint 5 apoyando en los tests de las historias de usuario de parkings.
  * **Gestión:**
    * **Configuración inicial del repositorio:** participación en la configuración del repositorio en el Sprint 1.
    * **Historias de usuario, priorización y criterios INVEST:** redacción y revisión de los criterios de aceptación, prioridades y estimaciones de tamaño de las historias de usuario, verificando además que cumplen los criterios INVEST (Sprint 2).
    * **Issues y tablero:** vinculación de las historias de usuario con el tablero y las *Issues*, además del seguimiento y actualización de las tareas (moviéndolas y marcándolas como *Done* al completarse en cada sprint).
    * **Retrospectives y Reviews:** participación en la redacción de las *Sprint Retrospectives* y *Sprint Reviews* en casi todos los sprints.
    * **Gestión de riesgos:** colaboración junto con otros miembros del equipo en la identificación y redacción de posibles riesgos del proyecto, encargándome especialmente de su revisión, corrección y actualización (Sprint 4).
    * **RTFs:** colaboración en la revisión técnica formal (RTF) realizada a la aplicación SaludOS y redacción del acta correspondiente; además de recibir el feedback de las RTFs hechas a nuestro proyecto y corregir los errores principales detectados.

* **Contribución global al proyecto:** Mi aportación ha combinado el desarrollo funcional —centrado en la geolocalización del usuario (HU-01) y en las consultas de sombra por hora, por punto y por estación (HU-08, HU-09 y HU-10), junto con sus correspondientes pruebas unitarias— con tareas de organización, seguimiento y calidad. En este ámbito he participado en la configuración inicial del repositorio, la definición completa de los criterios de aceptación, prioridades, tamaños y validación INVEST de las historias de usuario, la gestión del tablero e *Issues*, la redacción de *Retrospectives* y *Reviews* en casi todos los sprints, la colaboración en la gestión de riesgos junto con otros compañeros y las revisiones técnicas formales (RTFs). Asimismo, en el Sprint 5 colaboré apoyando en los tests de las funcionalidades de parkings y trabajé de forma coordinada con el equipo a lo largo de los distintos sprints.

* **Contribución a la memoria:**
  * Redacción de la **Sección 2.1 (Estructura y funcionamiento del equipo)**.
  * Redacción de la **Sección 2.2 (Historias de Usuario)**, incluyendo la recopilación de todas las HUs (también las que quedaron fuera), sus estimaciones justificadas y criterios INVEST.
  * Redacción de mi parte en la **Sección 5.4 (Contribución individual en el uso de IA)**.
  * Redacción de mi parte en la **Sección 6 (Descripción del trabajo realizado por cada miembro del grupo)**.

### Miembro 4: José Manuel Lara Domenech

- **Rol(es) desempeñado(s):** Developer.

  **Código y funcionalidades:**
  - **Elección del stack del backend:** propuse usar **Node.js con Express** para el backend, stack que finalmente se adoptó.
  - **Backend (Node.js + Express):** colaboración en `backend/server.js` y en los endpoints de búsqueda de lugares (`/api/search`) y parkings (`/api/parkings`, `/api/parkings/:id/request`). Integración de Fuse.js para la búsqueda difusa y de la lógica de probabilidad de aparcamiento con persistencia en `parking_stats.json`.
  - **Extracción de datos de OpenStreetMap:** elaboración y ajuste de `backend/extract-places.js` para extraer calles, plazas, universidades, museos, parques, estaciones y aparcamientos de Madrid, con filtros de coordenadas, deduplicación y generación de `places.json`.
  - **Mapa 2D de la app (HU-02):** implementación del mapa 2D en `mobile-app`, junto con el toggle inicial entre 2D y 3D.
  - **Mejoras de interfaz:** varias mejoras de UI a lo largo del proyecto (disposición de controles, estilos, adaptación a móvil).
  - **Toggle 2D / 3D / 2D con sombras:** incorporación del control para alternar entre las tres vistas del mapa.
  - **Buscador (HU-12):** implementación del buscador de lugares en `mobile-app/src/app/index.tsx`, con debounce, desplegable de resultados, navegación por teclado, botón de borrado y conexión con el backend.
  - **Origen y destino (HU-11):** implementación de los setters de origen y destino y de su integración con el mapa y la búsqueda.
  - **Simulación solar (HU-06):** implementación de la lógica de simulación con número fijo de frames y duración de 10 segundos, corrección de errores de estado y ajuste de la animación.
  - **Parkings y probabilidad (HU-17, HU-18):** implementación de las funcionalidades relacionadas con parkings y con la probabilidad de disponibilidad, incluyendo el toggle de visualización, la llamada al backend y el renderizado de marcadores en el mapa.
  - **Pruebas unitarias:** creación y mantenimiento de `mobile-app/tests/solar-simulation.test.cjs`, con casos de caja blanca para `calculateSunPosition`. El proyecto cuenta con más tests en `backend/test/`, `backend/shaders/test/` y `mobile-app/tests/`; colaboré en la ejecución y verificación de esas suites. En el Sprint 5, por falta de tiempo, no pude completar los tests de las HUs de parkings; **Min me ayudó con esa parte**.

  **Gestión:**
  - **Configuración inicial del repositorio:** participación en la puesta en marcha del repositorio y de la estructura inicial del proyecto.
  - **Gestión de riesgos:** contribución a la identificación y revisión de riesgos.
  - **Retrospectivas:** aportaciones puntuales en alguna de las retrospectivas del equipo.

- **Contribución global al proyecto:**
  Mi aportación se ha centrado en la definición del stack del backend, el mapa 2D y la alternancia de vistas, el buscador y los setters de origen/destino, la simulación solar y las funcionalidades de parkings y probabilidad. También he contribuido a la configuración inicial del repositorio, a la gestión de riesgos y a alguna retrospectiva. En la parte de pruebas, además de los tests de simulación solar, colaboré en la verificación de las suites existentes y conté con el apoyo de Min para los tests de parkings en el Sprint 5. He trabajado de forma coordinada con el resto del equipo, asumiendo tareas de implementación, revisión y documentación según las necesidades de cada sprint.

- **Contribución a la memoria:**
  - Redacción de la sección **4. Código y Pruebas** (arquitectura del código, pruebas unitarias, tabla de tests, evidencia de ejecución, estrategia y limitaciones).
  - Redacción de la sección **5. Uso de IA Generativa** (herramientas, evolución del prompt engineering, retos y contribución individual).
  - Redacción de la sección **2.5. Sprint Plannings** (evolución de la planificación a lo largo de los sprints).

### Miembro 5: Víctor Sánchez Romero
* **Rol(es) desempeñado(s):** Desarrollador
* **Tareas realizadas:** 
  + Creación de los shaders que calculan las sombras y de la conexión al servidor.
  + Documentación del addon nativo.
  + Depuración del addon nativo (junto a Ouyang)
* **Contribución global al proyecto:** 
  Mi aportación se centra en una parte concreta del código, la del cálculo de sombras. He desarrollado la mayoría el motor de sombras del backend.
* **Contribución a la memoria:**
  + La sección **3. Otras tareas de gestión del proyecto**, en base al material de los compañeros.
  + Mi parte de la sección **5.4. Contribución individual en el uso de IA**
  + Mi parte de la sección **6. Descripción del trabajo realizado por cada miembro del grupo**

