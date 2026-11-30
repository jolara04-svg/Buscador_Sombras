const assert = require('node:assert/strict');
const net = require('node:net');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { after, before, describe, it } = require('node:test');

const backendDir = path.resolve(__dirname, '..');
const places = require(path.join(backendDir, 'places.json'));
let port;
let baseUrl;

async function findAvailablePort() {
  const probe = net.createServer();
  await new Promise((resolve, reject) => {
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', resolve);
  });
  const assignedPort = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  return assignedPort;
}

async function waitForServer() {
  const deadline = Date.now() + 10000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${baseUrl}/api/parkings?lat=40.4201752&lon=-3.6994808&radius=1`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('El servidor de pruebas no respondió a tiempo');
}

async function request(route) {
  return fetch(`${baseUrl}${route}`);
}

let server;
before(async () => {
  port = await findAvailablePort();
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ['test/server-launcher.js'], {
    cwd: backendDir,
    env: { ...process.env, TEST_PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await waitForServer();
});

after(async () => {
  if (!server || server.exitCode !== null) return;
  server.kill('SIGTERM');
  await new Promise(resolve => {
    const timer = setTimeout(() => {
      server.kill('SIGKILL');
      resolve();
    }, 2000);
    server.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
});

describe('HU17 - consulta de aparcamientos cercanos', () => {
  it('rechaza una consulta sin coordenadas válidas', async () => {
    const response = await request('/api/parkings?lat=no&lon=-3.6994');

    assert.equal(response.status, 400);
    assert.match((await response.json()).error, /lat.*lon.*válidos/i);
  });

  it('devuelve aparcamientos dentro del radio, ordenados y con disponibilidad horaria', async () => {
    const response = await request(
      '/api/parkings?lat=40.4201752&lon=-3.6994808&radius=250&hora=14:30',
    );

    assert.equal(response.status, 200);
    const parkings = await response.json();
    assert.ok(parkings.length > 0, 'Debe existir al menos un aparcamiento cercano');

    const parkingIds = new Set(
      places
        .filter(place => place.tipo === 'Parking' || place.tipo === 'Parking en Calle')
        .map(place => place.id),
    );

    for (const parking of parkings) {
      assert.ok(parkingIds.has(parking.id), `${parking.id} debe ser un aparcamiento`);
      assert.ok(parking.distancia <= 250, 'No debe superar el radio solicitado');
      assert.equal(typeof parking.probabilidad, 'number');
      assert.ok(parking.probabilidad >= 0 && parking.probabilidad <= 100);
      assert.equal(parking.franjaHoraria, '14:00 - 15:00');
    }

    assert.deepEqual(
      parkings.map(parking => parking.distancia),
      [...parkings].map(parking => parking.distancia).sort((a, b) => a - b),
    );

    const calleDelClavel = parkings.find(parking => parking.id === 4487807);
    assert.ok(calleDelClavel, 'Debe devolver Calle del Clavel en su propio punto');
    assert.equal(calleDelClavel.distancia, 0);
    assert.equal(calleDelClavel.probabilidad, 96);
  });

  it('limita a treinta resultados aunque el radio abarque toda la ciudad', async () => {
    const response = await request(
      '/api/parkings?lat=40.4168&lon=-3.7038&radius=100000&hora=10',
    );

    assert.equal(response.status, 200);
    const parkings = await response.json();
    assert.ok(parkings.length > 0);
    assert.ok(parkings.length <= 30);
    assert.ok(parkings.every(parking => Number.isInteger(parking.distancia)));
  });
});
