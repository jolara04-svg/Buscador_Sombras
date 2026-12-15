import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { buildGraph } from './core.mjs';
import { encodeMadridGraph } from './madrid-graph-format.mjs';

const sourcePath = process.argv[2];
if (!sourcePath) throw new Error('Uso: node experiments/shadow-routing/generate-madrid.mjs <madrid.osm.pbf>');

const directory = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(directory, 'madrid-config.json');
const config = JSON.parse(await fs.readFile(configPath, 'utf8'));
const scratch = await fs.mkdtemp(path.join(os.tmpdir(), 'sombrapp-osm-'));
const extractedPath = path.join(scratch, 'walkways.json');
const output = path.join(directory, 'data', 'madrid-graph.json.gz');
let staging;
try {
  execFileSync(process.env.PYTHON || 'python', [
    path.join(directory, 'extract-madrid-osm.py'),
    path.resolve(sourcePath), extractedPath, configPath,
  ], { stdio: 'inherit' });
  const osm = JSON.parse(await fs.readFile(extractedPath, 'utf8'));
  const graph = buildGraph(osm, config);
  if (!graph.edges.length) throw new Error('El extracto no contiene caminos peatonales en Madrid');
  graph.extractSource = 'https://download.geofabrik.de/europe/spain/madrid.html';
  graph.extractTimestamp = osm.sourceTimestamp;
  const compressed = gzipSync(JSON.stringify(encodeMadridGraph(graph)), { level: 6 });
  staging = output + '.' + process.pid + '.tmp';
  await fs.writeFile(staging, compressed, { flag: 'wx' });
  await fs.rename(staging, output);
  staging = undefined;
  console.log(JSON.stringify({ output, nodes: graph.nodes.length, edges: graph.edges.length, bytes: compressed.length }));
} finally {
  if (staging) await fs.rm(staging, { force: true });
  await fs.rm(extractedPath, { force: true });
  await fs.rmdir(scratch);
}
