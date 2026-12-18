# SombrApp

SombrApp calcula rutas a pie en Madrid y parte de su entorno. Compara la distancia y la exposición al sol cuando hay datos de sombras para el recorrido. Permite buscar lugares, explorar el mapa 2D y las capas 3D, simular sombras por fecha y hora y consultar aparcamientos cercanos.

## Arranque local

Usa Node.js 22.13 o una versión posterior de la rama 22, npm y dos terminales abiertas desde la raíz del repositorio.

**Terminal 1 · Backend**

```powershell
cd backend
npm ci --ignore-scripts
node server.js
```

Este arranque instala las dependencias JavaScript sin compilar el módulo de sombras. Permite probar la búsqueda, los datos del mapa, los aparcamientos y la ruta rápida. Abre [el manifiesto](http://localhost:3000/manifest) y [una búsqueda de prueba](http://localhost:3000/api/search?q=facultad) para verificar la conexión. Si necesitas otro puerto, define `$env:PORT = '3001'` antes de arrancar y usa ese puerto también en la app.

**Terminal 2 · App**

```powershell
cd mobile-app
npm ci
npx expo start --web
```

En la web, la app usa `http://localhost:3000` por defecto. En un emulador Android usa `http://10.0.2.2:3000`. Para un móvil físico conectado a la misma red, sustituye la IP del ejemplo por la del ordenador y arranca Expo después de establecer la variable:

```powershell
$env:EXPO_PUBLIC_BACKEND_URL = 'http://192.168.1.100:3000'
npx expo start
```

Si falla la conexión en el móvil, abre `/manifest` desde su navegador con esa misma IP y puerto. Comprueba la red local y que el firewall permite la conexión al backend.

### Rutas con sombra

La app consulta el grafo peatonal `madrid`, construido con datos de OpenStreetMap. Los puntos se conectan a un camino peatonal hasta 100 m. Si los caminos más próximos están aislados entre sí, el buscador prueba la pareja conectada más cercana dentro de ese límite. La ruta rápida usa toda la red conectada, sin depender del addon. Con luz diurna, la alternativa de sombra se busca en un corredor alrededor del trayecto y solo usa caminos con datos suficientes para estimar la exposición. Si no hay una alternativa cubierta o el cálculo excede su presupuesto, la app conserva la ruta rápida y muestra el motivo.

La comparación real requiere compilar el addon y ejecutar Python/OpenGL en un entorno compatible. La configuración documentada usa Windows, herramientas de compilación de C++, una instalación coherente de Python y NumPy, pygame, PyOpenGL y trimesh. Usa la misma versión de Python para cabeceras, bibliotecas y ejecución. Consulta la [preparación del módulo nativo](README%20CAMBIOS%20VICTOR.md) para los comandos y la configuración de Windows. Si el addon falla, el backend sigue sirviendo el resto de funciones y puede devolver 503 al solicitar una ruta con sombra.

Desde `backend`, este diagnóstico usa el shader real y el grafo del campus:

```powershell
node routing/check-alternatives.cjs 35 180 0.5 --campus
```

El 50 % pondera `0,5 × distancia + 0,5 × metros al sol`. El 100 % busca menos metros al sol dentro del corredor analizado. Las sombras se estiman con edificios y la posición solar de la franja de salida. La vegetación del visor afecta a la simulación visual. Puentes y túneles pueden formar parte de la ruta rápida y quedan fuera de la estimación de sombras. Si la ruta rápida atraviesa un tramo sin datos, una alternativa cubierta puede mostrarse sin una cifra de ahorro comparativa.

### Actualizar el grafo de Madrid

El backend carga `backend/experiments/shadow-routing/data/madrid-graph.json.gz`. El rectángulo de trabajo abarca Madrid y parte de los municipios limítrofes. La cobertura efectiva depende de los caminos del extracto y su conectividad. El grafo incluye la atribución de [OpenStreetMap y su licencia ODbL](https://www.openstreetmap.org/copyright).

Para regenerarlo, descarga el [extracto de Madrid de Geofabrik](https://download.geofabrik.de/europe/spain/madrid.html). Desde la carpeta `backend`, con Python y Node.js disponibles:

```powershell
python -m pip install osmium
node experiments/shadow-routing/generate-madrid.mjs C:\ruta\madrid-latest.osm.pbf
```

Reinicia el backend tras regenerar el archivo. La batería del backend comprueba las rutas reales de Sol a Plaza Mayor y de Villaverde Alto a Barajas con ese grafo. Los grafos `local` y `campus` siguen disponibles para las pruebas existentes.

Como comprobación con el addon, usa el origen `40.4164905, -3.7050873` y el destino `40.4156435, -3.7016665`, el **14 de julio de 2026 a las 16:30 (Madrid)**, con preferencia de sombra del **50 %**. En la comprobación por API, la rápida midió 417,26 m, de los que 225,85 m eran al sol. La alternativa midió 483,56 m, con 53,72 m al sol. Las cifras pueden variar si se eligen puntos cercanos en el mapa o se actualizan los datos.

## Pruebas

- Desde `backend`, ejecuta `npm test` para comprobar la API, el enrutamiento y la cobertura con datos de prueba. La suite arranca su propio servidor.
- Desde `mobile-app`, ejecuta `npm test`, `npm run lint` y `npx tsc --noEmit`.
- Consulta [TESTING.txt](TESTING.txt) para más contexto y [ACLARACION.md](ACLARACION.md) para la incidencia de Three.js y Hermes.

## Miembros

- Galileo García Herraiz
- Min Guan
- José Manuel Lara Domenech
- Víctor Sanchez Romero
- Ouyang Zhou Zhou

## Documentación

- [Memoria del proyecto](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Memoria)
- [Wiki del proyecto](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Home)
- [Backlog de producto](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Backlog-de-producto)
- [Historias de usuario](https://github.com/jolara04-svg/Buscador_Sombras/wiki/Historias-de-usuario)
