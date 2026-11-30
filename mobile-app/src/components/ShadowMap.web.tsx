import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Mapa2D, type Mapa2DProps, type MapViewport } from './Mapa2D.web';
import { buildingShaderMaterial, shadowShaderMaterialDefault, getShadowCastMatrix } from './shadersSombras';
import { chunkReference, mercator, metersPerPixel, shadowTilesForViewport, tileKey, tileOffsetFromReference, tilesAvailableInManifest, type ShadowTileManifest, type TileCoordinate } from './shadow-map-projection';
import { disposeChunk } from './chunk-stream';
import { sourceEnabled, sourceOpacity, tileSourceUrl, type ShadowSourceSelection } from './shadow-map-sources';
import type { ShadowLayerSelection, ShadowLayerWeights } from './shadow-settings';
import { ShadowLayerControls } from './ShadowLayerControls';
import { BACKEND_URL } from '@/constants/backend';

type Props = Mapa2DProps & { chunkURL: string; azimuth: number; elevation: number; sources?: ShadowSourceSelection; weights?: ShadowLayerWeights; onSelectionChange?: (selection: ShadowLayerSelection) => void; onWeightChange?: (layer: 'buildings' | 'trees', value: number) => void };
type Overlay = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.OrthographicCamera;
  shadow: THREE.ShaderMaterial;
  buildings: THREE.ShaderMaterial;
  vegetation: THREE.ShaderMaterial;
  reference: ReturnType<typeof chunkReference>;
  ensureTiles: (viewport: MapViewport) => void;
};

type ShadowSource = 'buildings' | 'trees';
type Manifest = ShadowTileManifest;

const MAX_TILE_RADIUS = 3;

async function runWithConcurrency<T>(items: T[], limit: number, task: (item: T) => Promise<void>) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const item = items[next];
      next += 1;
      await task(item);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

function draw(overlay: Overlay, viewport: MapViewport) {
  if (viewport.width <= 0 || viewport.height <= 0) return;
  const { renderer, camera, scene, reference } = overlay;
  const center = mercator(viewport.centerLat, viewport.centerLon);
  const units = metersPerPixel(viewport.zoom) / reference.scale;
  camera.left = -viewport.width * units / 2;
  camera.right = -camera.left;
  camera.top = viewport.height * units / 2;
  camera.bottom = -camera.top;
  camera.position.set((center.x - reference.x) / reference.scale, (center.y - reference.y) / reference.scale, 1000);
  camera.updateProjectionMatrix();
  renderer.setSize(viewport.width, viewport.height, false);
  renderer.render(scene, camera);
}

export function ShadowMap({ chunkURL, azimuth, elevation, sources, weights, onSelectionChange, onWeightChange, ...mapProps }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<Overlay | null>(null);
  const [viewport, setViewport] = useState<MapViewport | null>(null);
  const latest = useRef({ azimuth, elevation, viewport, weights, chunkURL, sources });
  const [error, setError] = useState<string | null>(null);

  const sourceSelectionKey = JSON.stringify(sources);

  useEffect(() => {
    latest.current = { azimuth, elevation, viewport, weights, chunkURL, sources };
  }, [azimuth, elevation, viewport, weights, chunkURL, sources]);
  useEffect(() => {
    if (!canvas.current) return;
    let active = true;
    setError(null);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas.current, alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    renderer.setClearColor(0, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 2000);
    const shadow = shadowShaderMaterialDefault(latest.current.azimuth, latest.current.elevation, 1);
    const buildings = buildingShaderMaterial(1);
    const trees = shadowShaderMaterialDefault(latest.current.azimuth, latest.current.elevation, 1);
    trees.uniforms.shadowColor.value.w = 0.5 * sourceOpacity('trees', latest.current.weights);
    const state: Overlay = {
      renderer,
      scene,
      camera,
      shadow,
      buildings,
      vegetation: trees,
      reference: chunkReference(latest.current.chunkURL),
      ensureTiles: () => {},
    };
    overlay.current = state;
    if (latest.current.viewport) draw(state, latest.current.viewport);

    const loader = new GLTFLoader();
    const originTile: TileCoordinate = { x: state.reference.tileX, y: state.reference.tileY, z: 16 };
    const loadedTiles = new Map<string, { meshes: THREE.Mesh[]; geometries: THREE.BufferGeometry[] }>();
    const loadingTiles = new Set<string>();
    const manifests = new Map<ShadowSource, Manifest | null>();
    let groundZ: number | null = null;

    const materialFor = (source: ShadowSource) => source === 'trees' ? trees : shadow;
    const isOrigin = (tile: TileCoordinate) => tile.x === originTile.x && tile.y === originTile.y;

    const evictTile = (key: string) => {
      const entry = loadedTiles.get(key);
      if (!entry) return;
      entry.meshes.forEach(mesh => scene.remove(mesh));
      entry.geometries.forEach(geometry => geometry.dispose());
      loadedTiles.delete(key);
    };
 
    const loadManifest = async (source: ShadowSource) => {
      if (manifests.has(source)) return manifests.get(source) ?? null;
      try {
        const base = new URL(latest.current.chunkURL);
        const response = await fetch(`${base.origin}/manifest/${source}`);
        const manifest = response.ok ? await response.json() as Manifest : null;
        manifests.set(source, manifest);
        return manifest;
      } catch {
        manifests.set(source, null);
        return null;
      }
    };

    const loadTile = async (source: ShadowSource, tile: TileCoordinate, manifest: Manifest | null) => {
      const key = `${source}:${tileKey(tile)}`;
      if (!active || loadedTiles.has(key) || loadingTiles.has(key)) return;
      if (manifest ? tilesAvailableInManifest([tile], manifest).length === 0 : !isOrigin(tile)) return;

      loadingTiles.add(key);
      try {
        const url = tileSourceUrl(latest.current.chunkURL, source, tile.x, tile.y, tile.z);
        const gltf = await loader.loadAsync(url);
        if (!active) {
          disposeChunk(gltf.scene);
          return;
        }

        gltf.scene.updateMatrixWorld(true);
        const offset = tileOffsetFromReference(tile, state.reference);
        const geometries: THREE.BufferGeometry[] = [];
        const bounds = new THREE.Box3();
        gltf.scene.traverse(object => {
          if (!(object instanceof THREE.Mesh)) return;
          const geometry = object.geometry.clone().applyMatrix4(object.matrixWorld);
          geometry.translate(offset.x, offset.y, 0);
          geometry.computeBoundingBox();
          if (geometry.boundingBox) bounds.union(geometry.boundingBox);
          geometries.push(geometry);
        });
        disposeChunk(gltf.scene);

        if (!geometries.length || bounds.isEmpty()) return;
        if (groundZ === null) groundZ = bounds.min.z;

        const meshes: THREE.Mesh[] = [];
        geometries.forEach(geometry => {
          geometry.translate(0, 0, -groundZ!);
          const material = materialFor(source);
          const cast = new THREE.Mesh(geometry, material);
          // The shader moves vertices outside the original geometry bounds.
          cast.frustumCulled = false;
          scene.add(cast);
          meshes.push(cast);
          if (source === 'buildings') {
            const building = new THREE.Mesh(geometry, buildings);
            building.frustumCulled = false;
            scene.add(building);
            meshes.push(building);
          }
        });
        loadedTiles.set(key, { meshes, geometries });
        materialFor(source).uniforms.shadowCastMatrix.value.copy(getShadowCastMatrix(latest.current.azimuth, latest.current.elevation, 1));
        if (latest.current.viewport) draw(state, latest.current.viewport);
      } catch (loadError) {
        if (active && isOrigin(tile)) {
          console.warn(`No se pudo cargar el chunk central de ${source}:`, loadError);
          setError(`No se pudieron cargar las capas 3D desde ${BACKEND_URL}. Comprueba la conexión y vuelve a intentarlo.`);
        }
      } finally {
        loadingTiles.delete(key);
      }
    };

    state.ensureTiles = (nextViewport) => {
      // const tiles = shadowTilesForViewport(chunkURL, nextViewport);
      // const sourcesToLoad = (['buildings', 'trees'] as const).filter(source => sourceEnabled(sources, source));
      
      const allTiles = shadowTilesForViewport(latest.current.chunkURL, nextViewport);
      if (!allTiles.length) return;
 
      const centerX = Math.round(allTiles.reduce((sum, t) => sum + t.x, 0) / allTiles.length);
      const centerY = Math.round(allTiles.reduce((sum, t) => sum + t.y, 0) / allTiles.length);
      const tiles = allTiles.filter(
        t => Math.max(Math.abs(t.x - centerX), Math.abs(t.y - centerY)) <= MAX_TILE_RADIUS
      );
 
      const sourcesToLoad = (['buildings', 'trees'] as const).filter(source => sourceEnabled(latest.current.sources, source));
 
      const desiredKeys = new Set<string>();
      for (const source of sourcesToLoad) {
        for (const tile of tiles) {
          desiredKeys.add(`${source}:${tileKey(tile)}`);
        }
      }
      for (const key of Array.from(loadedTiles.keys())) {
        if (!desiredKeys.has(key)) evictTile(key);
      }
 
      
      void (async () => {
        const jobs: { source: ShadowSource; tile: TileCoordinate; manifest: Manifest | null }[] = [];
        for (const source of sourcesToLoad) {
          const manifest = await loadManifest(source);
          const available = manifest ? tilesAvailableInManifest(tiles, manifest) : tiles.filter(isOrigin);
          available.forEach(tile => jobs.push({ source, tile, manifest }));
        }
        await runWithConcurrency(jobs, 4, ({ source, tile, manifest }) => loadTile(source, tile, manifest));
        if (active && latest.current.viewport) draw(state, latest.current.viewport);
      })();
    };

    if (latest.current.viewport) state.ensureTiles(latest.current.viewport);

    return () => {
      active = false;
      overlay.current = null;
      // const geometries = new Set<THREE.BufferGeometry>();
      // scene.traverse(object => { if (object instanceof THREE.Mesh) geometries.add(object.geometry); });
      // geometries.forEach(geometry => geometry.dispose());
      for (const key of Array.from(loadedTiles.keys())) evictTile(key);
      shadow.dispose();
      buildings.dispose();
      state.vegetation.dispose();
      renderer.dispose();
    };
  // }, [chunkURL, sourceSelectionKey, sources]);
  }, []);

  useEffect(() => {
    const state = overlay.current;
    if (!state || !viewport) return;
    state.ensureTiles(viewport);
  }, [viewport, chunkURL, sourceSelectionKey]);
 

  useEffect(() => {
    const state = overlay.current;
    if (!state || !viewport) return;
    // state.ensureTiles(viewport);
    state.shadow.uniforms.shadowCastMatrix.value.copy(getShadowCastMatrix(azimuth, elevation, 1));
    state.shadow.uniforms.shadowColor.value.w = elevation > 0 ? 0.5 * sourceOpacity('buildings', weights) : 0;
    state.vegetation.uniforms.shadowCastMatrix.value.copy(getShadowCastMatrix(azimuth, elevation, 1));
    state.vegetation.uniforms.shadowColor.value.w = elevation > 0 ? 0.5 * sourceOpacity('trees', weights) : 0;
    draw(state, viewport);
  }, [azimuth, elevation, viewport, weights]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', flex: 1, overflow: 'hidden' }}>
      <Mapa2D {...mapProps} onViewportChange={setViewport} />
      <canvas ref={canvas} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
      {error && <div role="status" style={{ position: 'absolute', bottom: 28, left: 12, right: 12, background: 'white', padding: 8, overflowWrap: 'anywhere' }}>{error}</div>}
      {sources && weights && onSelectionChange && onWeightChange && <ShadowLayerControls selection={sources} weights={weights} onSelectionChange={onSelectionChange} onWeightChange={onWeightChange} />}
    </div>
  );
}
