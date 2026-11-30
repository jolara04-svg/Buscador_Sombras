# SombrApp

SombrApp compara rutas a pie o en bicicleta por distancia y exposición al sol en el campus de la UCM. Permite buscar lugares, explorar el mapa 2D y las capas 3D, simular sombras por fecha y hora y consultar aparcamientos cercanos. La ficha de cada aparcamiento indica si hay datos de ocupación disponibles.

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

La comparación real requiere compilar el addon y ejecutar Python/OpenGL en un entorno compatible. La configuración documentada usa Windows, herramientas de compilación de C++, una instalación coherente de Python y NumPy, pygame, PyOpenGL y trimesh. Usa la misma versión de Python para cabeceras, bibliotecas y ejecución. Consulta la [preparación del módulo nativo](README%20CAMBIOS%20VICTOR.md) para los comandos y la configuración de Windows. Si el addon falla, el backend sigue sirviendo el resto de funciones y puede devolver 503 al solicitar una ruta con sombra.

Desde `backend`, este diagnóstico usa el shader real y el grafo del campus:

```powershell
node routing/check-alternatives.cjs 35 180 0.5 --campus
```

El 50 % minimiza `0,5 × distancia + 0,5 × metros al sol`. La vegetación del visor afecta a la simulación visual. Las rutas nativas usan la geometría de edificios. La cobertura depende de los datos disponibles en cada tramo. Consulta el [caso de aceptación HU-15](REVISIONES_TECNICAS.md#hu-15--ruta-equilibrada) para las coordenadas y el resultado esperado.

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
