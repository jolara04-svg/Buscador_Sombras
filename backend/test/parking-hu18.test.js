const assert = require('node:assert/strict');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { after, before, describe, it } = require('node:test');

const backendDir = path.resolve(__dirname, '..');
const sourceStatsPath = path.join(backendDir, 'parking_stats.json');
const parkingId = '26341193';
let statsPath;
let tempDirectory;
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
      const response = await fetch(`${baseUrl}/api/parkings?lat=40.4144691&lon=-3.7035492&radius=1`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('El servidor de pruebas no respondió a tiempo');
}

async function request(route, options) {
  return fetch(`${baseUrl}${route}`, options);
}

let server;
let originalStats;
before(async () => {
  tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'buscador-sombras-hu18-'));
  statsPath = path.join(tempDirectory, 'parking_stats.json');
  originalStats = fs.readFileSync(sourceStatsPath);
  fs.writeFileSync(statsPath, originalStats);
  port = await findAvailablePort();
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ['test/server-launcher.js'], {
    cwd: backendDir,
    env: {
      ...process.env,
      TEST_PORT: String(port),
      PARKING_STATS_FILE: statsPath,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await waitForServer();
});

after(async () => {
  if (server && server.exitCode === null) {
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
  }
  if (tempDirectory) {
    fs.rmSync(tempDirectory, { recursive: true, force: true });
  }
});

describe('HU18 - registrar consultas de aparcamiento', () => {
  it('incrementa la estadística de la hora consultada y conserva separadas las demás horas', async () => {
    const initialStats = JSON.parse(originalStats.toString('utf8'));
    const initialHourSeven = initialStats[parkingId]?.['7'] || 0;
    const initialHourEight = initialStats[parkingId]?.['8'] || 0;

    const first = await request(`/api/parkings/${parkingId}/request?hora=07:15`, {
      method: 'POST',
    });
    assert.equal(first.status, 200);
    assert.deepEqual(await first.json(), {
      success: true,
      hora: 7,
      contadorActual: initialHourSeven + 1,
    });

    const second = await request(`/api/parkings/${parkingId}/request?hora=07:45`, {
      method: 'POST',
    });
    assert.equal(second.status, 200);
    assert.deepEqual(await second.json(), {
      success: true,
      hora: 7,
      contadorActual: initialHourSeven + 2,
    });

    const otherHour = await request(`/api/parkings/${parkingId}/request?hora=08:00`, {
      method: 'POST',
    });
    assert.equal(otherHour.status, 200);
    assert.deepEqual(await otherHour.json(), {
      success: true,
      hora: 8,
      contadorActual: initialHourEight + 1,
    });

    const persistedStats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
    assert.equal(persistedStats[parkingId]['7'], initialHourSeven + 2);
    assert.equal(persistedStats[parkingId]['8'], initialHourEight + 1);
  });

  it('acepta un identificador nuevo y crea su contador inicial', async () => {
    const newParkingId = 'hu18-test-parking';
    const response = await request(`/api/parkings/${newParkingId}/request?hora=21`, {
      method: 'POST',
    });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      success: true,
      hora: 21,
      contadorActual: 1,
    });

    const persistedStats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
    assert.equal(persistedStats[newParkingId]['21'], 1);
  });
});
