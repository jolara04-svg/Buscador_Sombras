const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const Fuse = require('fuse.js');

const manifests = {
  buildings: require('./madrid_chunks/manifest.json'),
  trees: require('./madrid_trees/manifest.json'),
};
const layerDirectories = {
  buildings: 'madrid_chunks',
  trees: 'madrid_trees',
};
const layerNames = {
  buildings: 'edificios',
  trees: 'árboles',
};

const app = express();
const PORT = 3000;
const ZOOM = 16;

// Línea necesaria para usar desde web por seguridad en browsers.
app.use(cors());
require('./routing/routes.cjs').installVictorRoutes(app);

// -------------------------------------------------------------
// Carga de datos y configuración de Fuse.js para el buscador
// -------------------------------------------------------------
let placesData = [];
const placesFilePath = path.join(__dirname, 'places.json');

try {
  if (fs.existsSync(placesFilePath)) {
    const rawData = fs.readFileSync(placesFilePath, 'utf8');
    placesData = JSON.parse(rawData);
    console.log(`[Buscador] Cargados ${placesData.length} lugares en memoria correctamente.`);
  } else {
    console.warn(`[Buscador] Advertencia: No se encontró places.json en ${placesFilePath}. Ejecuta "node extract-places.js".`);
  }
} catch (err) {
  console.error('[Buscador] Error al cargar places.json:', err.message);
}

// Carga de estadísticas de aparcamiento y disponibilidad
let parkingStats = {};
const parkingStatsFilePath = process.env.PARKING_STATS_FILE
  ? path.resolve(process.env.PARKING_STATS_FILE)
  : path.join(__dirname, 'parking_stats.json');

try {
  if (fs.existsSync(parkingStatsFilePath)) {
    const rawStats = fs.readFileSync(parkingStatsFilePath, 'utf8');
    parkingStats = JSON.parse(rawStats);
    console.log('[Parkings] Estadísticas de aparcamiento cargadas correctamente.');
  } else {
    console.log('[Parkings] No se encontró parking_stats.json, inicializando vacío.');
    parkingStats = {};
  }
} catch (err) {
  console.error('[Parkings] Error al cargar parking_stats.json:', err.message);
}

/**
 * Guarda las estadísticas actuales de parkings en el archivo JSON persistente.
 */
function guardarEstadisticas() {
  try {
    fs.writeFileSync(parkingStatsFilePath, JSON.stringify(parkingStats, null, 2), 'utf8');
  } catch (err) {
    console.error('[Parkings] Error al guardar parking_stats.json:', err.message);
  }
}


/**
 * Extrae una hora válida (0-23) del parámetro query "hora" ("HH:MM" o "HH").
 * Si no es válida o no se envía, devuelve la hora actual del servidor.
 */
function obtenerHoraConsulta(horaParam) {
  if (typeof horaParam === 'string') {
    const match = horaParam.trim().match(/^([01]?\d|2[0-3])(?::[0-5]\d)?$/);
    if (match) {
      return parseInt(match[1], 10);
    }
  }
  return new Date().getHours();
}

/**
 * Calcula la distancia en metros entre dos puntos geográficos usando la fórmula de Haversine.
 * @param {number} lat1 - Latitud del punto 1.
 * @param {number} lon1 - Longitud del punto 1.
 * @param {number} lat2 - Latitud del punto 2.
 * @param {number} lon2 - Longitud del punto 2.
 * @returns {number} Distancia en metros.
 */
function calcularDistanciaHaversine(lat1, lon1, lat2, lon2) {
  const R = 6371e3; // Radio de la tierra en metros
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

const fuseOptions = {
  keys: ['nombre'],
  threshold: 0.3,         // Tolerancia a errores tipográficos (fuzzy search)
  distance: 100,
  ignoreLocation: true,   // Buscar en cualquier parte del nombre
  includeScore: true,
};

const fuse = new Fuse(placesData, fuseOptions);

/**
 * Convierte Latitud y Longitud a coordenadas de tesela (X, Y) para Web Mercator.
 * zoom 16 divide la tierra en un tablero de 2^16 x 2^16 chunks.
 * @param {number} lat - Latitud en grados decimales.
 * @param {number} lon - Longitud en grados decimales.
 * @param {number} [zoom=16] - Nivel de zoom de la tesela.
 * @returns {{x: number, y: number, z: number}} Coordenadas de tesela y zoom.
 */
function latLonToTile(lat, lon, zoom = 16) {
  const n = Math.pow(2, zoom);
  const x = Math.floor(((lon + 180) / 360) * n);
  
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );

  return { x, y, z: zoom };
}


function getLayer(layer) {
  return typeof layer === 'string' && Object.prototype.hasOwnProperty.call(manifests, layer)
    ? layer
    : null;
}

function isTileCoordinate(value) {
  return /^\d+$/.test(value);
}
/**
 * Comprueba si tenemos ese chunk en coordenadas Mercator basándose en el manifest.
 * @param {number|string} x - Coordenada X de la tesela.
 * @param {number|string} y - Coordenada Y de la tesela.
 * @returns {boolean} True si el chunk existe, false en caso contrario.
 */
function chunkExiste(layer, x, y) {
  const layerManifest = manifests[layer];
  const ys = layerManifest[String(x)];
  return ys ? ys.includes(String(y)) : false;
}

function chunkPath(layer, z, x, y) {
  return path.join(__dirname, layerDirectories[layer], String(z), String(x), `${y}.glb`);
}

function sendChunk(req, res, layer, z, x, y) {
  if (!getLayer(layer)) {
    return res.status(400).json({ error: 'La capa debe ser "buildings" o "trees".' });
  }
  if (Number(z) !== ZOOM || !isTileCoordinate(x) || !isTileCoordinate(y) || !chunkExiste(layer, x, y)) {
    return res.status(404).json({ error: `No existe ese chunk de ${layer}.` });
  }

  res.setHeader('Content-Type', 'model/gltf-binary');
  return res.sendFile(chunkPath(layer, z, x, y));
}

// Endpoint para obtener el manifest
app.get('/manifest', (req, res) => {
  res.json(manifests.buildings);
});

app.get('/manifest/:layer', (req, res) => {
  const layer = getLayer(req.params.layer);
  if (!layer) {
    return res.status(400).json({ error: 'La capa debe ser "buildings" o "trees".' });
  }
  return res.json(manifests[layer]);
});

// -------------------------------------------------------------
// Endpoint de Búsqueda: GET /api/search?q=...
// Devuelve hasta 10 resultados ordenados por relevancia usando Fuse.js
// -------------------------------------------------------------
app.get('/api/search', (req, res) => {
  const query = req.query.q;
  if (!query || typeof query !== 'string' || query.trim() === '') {
    return res.json([]);
  }

  const searchTerm = query.trim();
  const searchResults = fuse.search(searchTerm);

  // Limitar al top 10 y extraer el objeto original
  const topResults = searchResults.slice(0, 10).map(result => result.item);

  res.json(topResults);
});

// -------------------------------------------------------------
// Endpoint de Parkings: GET /api/parkings?lat=...&lon=...&radius=...
// Devuelve parkings cercanos con probabilidad de disponibilidad calculada.
// -------------------------------------------------------------
app.get('/api/parkings', (req, res) => {
  const lat = parseFloat(req.query.lat);
  const lon = parseFloat(req.query.lon);
  const radius = req.query.radius ? parseFloat(req.query.radius) : 500;

  if (isNaN(lat) || isNaN(lon)) {
    return res.status(400).json({ error: 'Debes proporcionar "lat" y "lon" válidos.' });
  }

  const parkingsDisponibles = placesData.filter(place => place.tipo === 'Parking' || place.tipo === 'Parking en Calle');
  // const horaActual = new Date().getHours();
  const horaConsulta = obtenerHoraConsulta(req.query.hora);
  const horaInicioStr = `${String(horaConsulta).padStart(2, '0')}:00`;
  const horaFinStr = `${String((horaConsulta + 1) % 24).padStart(2, '0')}:00`;
  const franjaHoraria = `${horaInicioStr} - ${horaFinStr}`;

  const parkingsConDistanciaYProbabilidad = parkingsDisponibles.map(parking => {
    const distancia = calcularDistanciaHaversine(lat, lon, parking.lat, parking.lon);
    const statsId = String(parking.id);
    // const contador = (parkingStats[statsId] && parkingStats[statsId][horaActual]) || 0;
    const contador = (parkingStats[statsId] && parkingStats[statsId][horaConsulta]) || 0;
    const probabilidad = Math.max(0, 1 - (contador / 50));

    return {
      id: parking.id,
      nombre: parking.nombre,
      lat: parking.lat,
      lon: parking.lon,
      distancia: Math.round(distancia),
      probabilidad: Math.round(probabilidad * 100),
      franjaHoraria,
    };
  });

  const parkingsFiltrados = parkingsConDistanciaYProbabilidad
    .filter(p => p.distancia <= radius)
    .sort((a, b) => a.distancia - b.distancia)
    .slice(0, 30);

  res.json(parkingsFiltrados);
});

// -------------------------------------------------------------
// Endpoint de Solicitud de Parking: POST /api/parkings/:id/request
// Registra una solicitud/búsqueda de aparcamiento para actualizar estadísticas.
// -------------------------------------------------------------
app.post('/api/parkings/:id/request', (req, res) => {
  const parkingId = String(req.params.id);
  // const horaActual = new Date().getHours();
  const horaConsulta = obtenerHoraConsulta(req.query.hora);

  if (!parkingStats[parkingId]) {
    parkingStats[parkingId] = {};
  }

  // parkingStats[parkingId][horaActual] = (parkingStats[parkingId][horaActual] || 0) + 1;
  parkingStats[parkingId][horaConsulta] = (parkingStats[parkingId][horaConsulta] || 0) + 1;
  guardarEstadisticas();

  res.json({
    success: true,
    // contadorActual: parkingStats[parkingId][horaActual],
    hora: horaConsulta,
    contadorActual: parkingStats[parkingId][horaConsulta],
  });
});

// -------------------------------------------------------------
// Endpoint principal: Obtener chunk por Latitud y Longitud
// Ejemplo: GET /chunk?lat=40.4168&lon=-3.7038
// -------------------------------------------------------------
app.get('/chunk', (req, res) => {
  const layer = req.query.layer || 'buildings';
  if (!getLayer(layer)) {
    return res.status(400).json({ error: 'La capa debe ser "buildings" o "trees".' });
  }
  const lat = parseFloat(req.query.lat);
  const lon = parseFloat(req.query.lon);

  if (isNaN(lat) || isNaN(lon)) {
    return res.status(400).json({ error: 'Debes pasar "lat" y "lon" numéricos como query params.' });
  }

  // 1. Calculamos X e Y
  const { x, y, z } = latLonToTile(lat, lon, ZOOM);

  // 2. Comprobamos si el chunk existe
  if (!chunkExiste(layer, x, y)) {
    return res.status(404).json({
      error: `Sin ${layerNames[layer]} 3D en esta zona.`,
      tile: { z, x, y }
    });
  }

  // 3. Ruta al archivo .glb
  return sendChunk(req, res, layer, z, x, y);
});

// -------------------------------------------------------------
// Endpoint directamente coordenadas de Mercator
// Ejemplo: GET /tiles/16/32090/24720.glb
// -------------------------------------------------------------
app.get('/tiles/:z/:x/:y.glb', (req, res) => {
  const { z, x, y } = req.params;
  return sendChunk(req, res, 'buildings', z, x, y);
});

app.get('/tiles/:layer/:z/:x/:y.glb', (req, res) => {
  const { layer, z, x, y } = req.params;
  return sendChunk(req, res, layer, z, x, y);
});

app.listen(PORT, () => {
  console.log(` Servidor 3D de Madrid corriendo en http://localhost:${PORT}`);
  console.log(` Búsqueda disponible en: http://localhost:${PORT}/api/search?q=gran+via`);
});
