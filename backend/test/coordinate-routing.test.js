const {test}=require('node:test');
const assert=require('node:assert/strict');
const api=import('../routing/route-service.mjs');
const snap=import('../routing/snap-points.mjs');
const core=import('../experiments/shadow-routing/core.mjs');
function graph(){
  const nodes=[{id:'a',xy:[0,0]},{id:'b',xy:[100,0]},{id:'c',xy:[50,40]}],byId=new Map(nodes.map(n=>[n.id,n]));
  return {config:{center:{lat:40.45,lon:-3.73}},nodes,edges:[['a','b'],['a','c'],['c','b']].map(([source,target])=>{const a=byId.get(source).xy,b=byId.get(target).xy;return {source,target,geometry:[a,b],lengthM:Math.hypot(b[0]-a[0],b[1]-a[1]),forward:true,reverse:true};})};
}
async function request(){const {unproject}=await core,g=graph();return {graph:'local',origin:unproject(0,0,g.config.center),destination:unproject(100,0,g.config.center),at:'2026-11-23T12:20:00+01:00',sun:{elevationDeg:35,azimuthDeg:180}};}
test('coordenadas: rápida sin addon y equilibrio 50% elige desvio sombreado',async()=>{
  const {createRouteService}=await api,g=graph();let calls=0;
  const service=createRouteService({loadGraph:()=>g,hasCoverage:()=>true,getAddon:()=>({getShadow:(x,y,xx,yy)=>{calls++;return y>40.450001||yy>40.450001?1:0;}})});
  const input=await request(),fast=await service.plan({...input,mode:'fastest'});assert.ok(Math.abs(fast.lengthM-100)<1e-7);assert.equal(calls,0);assert.equal(fast.sunM,null);
  const balanced=await service.plan(input);assert.equal(balanced.shadePreference,.5);assert.ok(balanced.lengthM>100&&balanced.lengthM<130);assert.ok(balanced.sunM<1e-7);
  assert.equal(balanced.comparison.samePath,false);assert.ok(balanced.comparison.savedSunM>99);assert.ok(balanced.comparison.fastest.sunM>99);
  const noPreference=await service.plan({...input,shadePreference:0});assert.ok(Math.abs(noPreference.lengthM-100)<1e-7);
  const lowPreference=await service.plan({...input,shadePreference:.2});assert.ok(Math.abs(lowPreference.lengthM-100)<1e-7);assert.equal(lowPreference.comparison.samePath,true);
  assert.equal(noPreference.comparison.reason,'preference-zero');assert.equal(noPreference.comparison.fastest,null);
  const onlyShade=await service.plan({...input,shadePreference:1});assert.ok(onlyShade.sunM<1e-7);assert.ok(onlyShade.shadow.cacheHit);
});

test('coordenadas: cambiar el sol o la franja invalida la foto y puede cambiar la ruta',async()=>{
  const {createRouteService}=await api,input=await request(),g=graph();let calls=0;
  const service=createRouteService({loadGraph:()=>g,hasCoverage:()=>true,getAddon:()=>({getShadow:(x,y,xx,yy,elev,azim)=>{
    calls++;const detour=y>40.450001||yy>40.450001;return azim<-.1?Number(detour):Number(!detour);
  }})});
  const first=await service.plan(input);assert.equal(first.comparison.samePath,false);
  const before=calls;await service.plan(input);assert.equal(calls,before);
  const changed=await service.plan({...input,sun:{elevationDeg:35,azimuthDeg:90}});assert.equal(changed.comparison.samePath,true);assert.ok(calls>before);
  const after=calls;await service.plan({...input,at:'2026-11-23T12:30:00+01:00'});assert.ok(calls>after);
});
test('coordenadas: dos posiciones en la misma arista conservan el sentido',async()=>{
  const {snapRoutePoints}=await snap,{unproject}=await core;let g=graph();g.edges=[{...g.edges[0],reverse:false}];
  const {createRouteService}=await api,service=createRouteService({loadGraph:()=>g,getAddon:()=>{throw Error('No se usa');},hasCoverage:()=>false});
  const a=unproject(20,0,g.config.center),b=unproject(80,0,g.config.center),input=await request();
  const split=snapRoutePoints(g,a,b);assert.equal(split.graph.edges.length,3);
  const r=await service.plan({...input,origin:a,destination:b,mode:'fastest'});assert.ok(Math.abs(r.lengthM-60)<1e-6);
  await assert.rejects(service.plan({...input,origin:b,destination:a,mode:'fastest'}),/conectado/);
  g={...g,edges:[{...g.edges[0],reverse:true}]};
  const reverse=await service.plan({...input,origin:b,destination:a,mode:'fastest',at:'2026-11-23T12:29:50+01:00'});
  assert.ok(Math.abs(reverse.geometry[0].lon-b.lon)<1e-9);
  assert.ok(Math.abs(reverse.geometry.at(-1).lon-a.lon)<1e-9);
  assert.ok(Math.abs(reverse.stageLengthM-14)<1e-7);
  assert.ok(reverse.positionAtStageEnd.lon<b.lon&&reverse.positionAtStageEnd.lon>a.lon);
  const same=await service.plan({...input,origin:a,destination:a,mode:'fastest'});assert.equal(same.lengthM,0);
  await assert.rejects(service.plan({...input,origin:unproject(1000,1000,g.config.center),mode:'fastest'}),/menos de 100 m/);
});
test('coordenadas: sombra desconocida no impide rápida; noche no invoca shader',async()=>{
  const {createRouteService}=await api,input=await request();let calls=0;
  const s=createRouteService({loadGraph:()=>graph(),hasCoverage:()=>false,getAddon:()=>{calls++;return {getShadow:()=>0};}});
  await assert.rejects(s.plan(input),/datos de sombra/);assert.equal(calls,0);
  const fast=await s.plan({...input,mode:'fastest'});assert.ok(fast.lengthM>0);
  const zero=await s.plan({...input,shadePreference:0});assert.equal(zero.shadeM,null);assert.equal(calls,0);
  const night=await s.plan({...input,sun:{elevationDeg:-20,azimuthDeg:180}});assert.equal(night.shadow.provider,'night');assert.equal(night.sunM,0);assert.equal(calls,0);
  assert.equal(night.comparison.reason,'night');assert.equal(night.comparison.samePath,true);
  const {validateRouteRequest}=await api;assert.throws(()=>validateRouteRequest({...input,shadePreference:1.1}));
});

test('coordenadas: sin ventaja solar las rutas coinciden y lo explican',async()=>{
  const {createRouteService}=await api,input=await request();
  const service=createRouteService({loadGraph:()=>graph(),hasCoverage:()=>true,getAddon:()=>({getShadow:()=>0})});
  for(const shadePreference of [.5,1]){
    const r=await service.plan({...input,shadePreference});
    assert.equal(r.comparison.samePath,true);assert.equal(r.comparison.reason,'same-optimum');assert.equal(r.comparison.savedSunM,0);
    assert.ok(Math.abs(r.comparison.fastest.sunM-100)<1e-6);
  }
});

test('coordenadas: la cota espacial evita consultas nativas ajenas al trayecto',async()=>{
  const {createRouteService}=await api,{unproject}=await core,g=graph(),input=await request();
  g.nodes.push({id:'far',xy:[2000,0]});
  g.edges.push({source:'b',target:'far',geometry:[[100,0],[2000,0]],lengthM:1900,forward:true,reverse:true});
  let calls=0;
  const s=createRouteService({loadGraph:()=>g,hasCoverage:()=>true,getAddon:()=>({getShadow:(lon)=>{
    calls++;assert.ok(lon<unproject(200,0,g.config.center).lon,'no consulta el desvío remoto');return 0;
  }})});
  const r=await s.plan(input);assert.ok(Math.abs(r.lengthM-100)<1e-6);assert.ok(calls>0);
});

test('coordenadas: reutiliza cobertura y puntos; invalidar el grafo no reutiliza datos viejos',async()=>{
  const {createRouteService}=await api,{unproject}=await core,input=await request();
  let current=graph(),coverageCalls=0,nativeCalls=0,covered=true;
  const service=createRouteService({loadGraph:()=>current,hasCoverage:()=>{coverageCalls++;return covered;},getAddon:()=>({getShadow:()=>{nativeCalls++;return 0;}})});
  const first=await service.plan(input),checks=coverageCalls,calls=nativeCalls;
  const again=await service.plan(input);assert.deepEqual(again.geometry,first.geometry);assert.equal(coverageCalls,checks);assert.equal(nativeCalls,calls);
  const moved=await service.plan({...input,destination:unproject(50,0,current.config.center)});
  assert.ok(Math.abs(moved.lengthM-50)<1e-6);assert.notDeepEqual(moved.geometry,first.geometry);
  current=graph();const beforeReload=nativeCalls;
  await service.plan(input);assert.ok(nativeCalls>beforeReload);
  current=graph();covered=false;
  await assert.rejects(service.plan(input),/datos de sombra/);assert.ok(coverageCalls>checks);
  const fast=await service.plan({...input,mode:'fastest'});assert.ok(Math.abs(fast.lengthM-100)<1e-6);
});

test('grafo del campus: los viajes entre extremos de Madrid devuelven 422 sin consultar el shader', async () => {
  const { createRouteService } = await api;
  const campus = require('../experiments/shadow-routing/data/campus-graph.json');
  const northwest = { lat: 40.496, lon: -3.87 };
  const southeast = { lat: 40.335, lon: -3.54 };
  const inCampus = { lat: 40.4498328, lon: -3.7332325 };
  const service = createRouteService({
    loadGraph: () => campus,
    hasCoverage: () => true,
    getAddon: () => assert.fail('Fuera del campus no se debe cargar el shader'),
  });
  const input = { ...await request(), graph: 'campus' };

  for (const [origin, destination] of [[northwest, southeast], [southeast, northwest], [inCampus, southeast]]) {
    for (const mode of ['fastest', 'shade']) {
      await assert.rejects(service.plan({ ...input, origin, destination, mode, shadePreference: 1 }), {
        status: 422,
        message: /Ciudad Universitaria/,
      });
    }
  }
});

test('el índice espacial encuentra caminos en celdas vecinas y respeta el límite de 100 m', async () => {
  const { snapRoutePoints } = await snap;
  const { unproject } = await core;
  const center = { lat: 40.45, lon: -3.73 };
  const geometry = [[0, 130], [256, 130]];
  const network = {
    config: { center },
    nodes: [{ id: 'a', xy: geometry[0] }, { id: 'b', xy: geometry[1] }],
    edges: [{ source: 'a', target: 'b', geometry, lengthM: 256, forward: true, reverse: true }],
  };
  const destination = unproject(220, 130, center);
  const nearby = snapRoutePoints(network, unproject(100, 31, center), destination);
  assert.ok(Math.abs(nearby.snapped.origin.distanceM - 99) < 1e-6);
  assert.throws(() => snapRoutePoints(network, unproject(100, 29, center), destination), {
    status: 422,
    message: /100 m/,
  });
});

test('Madrid: si el camino más cercano está aislado, busca otro camino conectado a menos de 100 m', async () => {
  const { createRouteService } = await api;
  const { unproject } = await core;
  const network = graph();
  network.nodes.push({ id: 'island-start', xy: [0, -10] }, { id: 'island-end', xy: [10, -10] });
  network.edges.push({
    source: 'island-start', target: 'island-end', geometry: [[0, -10], [10, -10]],
    lengthM: 10, forward: true, reverse: true,
  });
  const service = createRouteService({ loadGraph: () => network });
  const input = {
    ...await request(),
    graph: 'madrid',
    mode: 'fastest',
    origin: unproject(0, -10, network.config.center),
  };
  const route = await service.plan(input);
  assert.ok(Math.abs(route.snapped.origin.distanceM - 10) < 1e-6);
  assert.ok(Math.abs(route.lengthM - 100) < 1e-6);
  assert.deepEqual((await service.plan(input)).geometry, route.geometry);
});

test('trayecto conectado de 30 km conserva distancia, duración y primer tramo temporal', async () => {
  const { createRouteService } = await api;
  const { unproject } = await core;
  const center = { lat: 40.45, lon: -3.73 };
  const nodes = Array.from({ length: 31 }, (_, index) => ({ id: String(index), xy: [index * 1000, 0] }));
  const edges = nodes.slice(1).map((target, index) => ({
    source: nodes[index].id,
    target: target.id,
    geometry: [nodes[index].xy, target.xy],
    lengthM: 1000,
    forward: true,
    reverse: true,
  }));
  const service = createRouteService({
    loadGraph: () => ({ config: { center }, nodes, edges }),
    hasCoverage: () => false,
    getAddon: () => assert.fail('La ruta rápida no necesita el shader'),
  });
  const result = await service.plan({
    ...await request(),
    origin: unproject(0, 0, center),
    destination: unproject(30000, 0, center),
    at: '2026-11-23T12:20:00+01:00',
    speedMps: 1.4,
    mode: 'fastest',
  });
  assert.ok(Math.abs(result.lengthM - 30000) < 1e-6);
  assert.ok(Math.abs(result.durationSeconds - 30000 / 1.4) < 1e-6);
  assert.ok(Math.abs(result.stageLengthM - 840) < 1e-6);
  assert.equal(result.nextRecalculateAt, '2026-11-23T11:30:00.000Z');
  assert.equal(result.sunM, null);
});

test('coordenadas y parámetros fuera de rango se rechazan antes de cargar el grafo', async () => {
  const { createRouteService } = await api;
  const input = await request();
  const service = createRouteService({ loadGraph: () => assert.fail('La petición debe validarse primero') });
  for (const [invalid, message] of [
    [{ origin: { lat: Infinity, lon: 0 } }, /coordenadas|latitud/],
    [{ destination: { lat: 0, lon: 181 } }, /coordenadas|latitud/],
    [{ at: '2026-11-23T12:20:00' }, /zona horaria/],
    [{ shadePreference: -0.01 }, /preferencia/],
    [{ speedMps: 0 }, /Velocidad/],
    [{ sun: { elevationDeg: 35, azimuthDeg: 360 } }, /solar/],
  ]) {
    assert.throws(() => service.plan({ ...input, ...invalid }), message);
  }
});

test('Madrid: la preferencia del 100 % evalúa el desvío local y deja fuera aristas lejanas', async () => {
  const { createRouteService } = await api;
  const { unproject } = await core;
  const g = graph();
  const farXY = [15000, 0];
  g.nodes.push({ id: 'far', xy: farXY });
  g.edges.push({ source: 'b', target: 'far', geometry: [[100, 0], farXY], lengthM: 14900, forward: true, reverse: true });
  let calls = 0;
  const service = createRouteService({
    loadGraph: () => g,
    hasCoverage: () => true,
    getAddon: () => ({
      getShadow: (lon, lat, endLon, endLat) => {
        calls++;
        const corridorEnd = unproject(100, 0, g.config.center).lon;
        assert.ok(lon <= corridorEnd && endLon <= corridorEnd);
        return Number(lat > 40.450001 || endLat > 40.450001);
      },
    }),
  });
  const input = { ...await request(), graph: 'madrid', shadePreference: 1 };
  const result = await service.plan(input);
  assert.ok(calls > 0);
  assert.ok(result.lengthM > 100 && result.lengthM < 130);
  assert.ok(result.sunM < 1e-7);
  assert.equal(result.shadow.scope, 'corridor');
  assert.ok(result.comparison.savedSunM > 99);
  const repeated = await service.plan(input);
  assert.equal(repeated.shadow.calls, 0);
  assert.equal(repeated.shadow.cacheHit, true);
});

test('Madrid: los tramos sin modelo solar siguen disponibles para la alternativa rápida', async () => {
  const { createRouteService } = await api;
  const g = graph();
  g.edges[0].shadowUnsupported = true;
  const service = createRouteService({
    loadGraph: () => g,
    hasCoverage: () => true,
    getAddon: () => ({ getShadow: () => 1 }),
  });
  const input = { ...await request(), graph: 'madrid' };
  const quick = await service.plan({ ...input, mode: 'fastest' });
  const shaded = await service.plan(input);
  assert.ok(Math.abs(quick.lengthM - 100) < 1e-6);
  assert.equal(quick.sunM, null);
  assert.ok(shaded.lengthM > quick.lengthM);
  assert.equal(shaded.comparison.reason, 'coverage-limited');
  assert.equal(shaded.comparison.fastest, null);
  assert.equal(shaded.comparison.savedSunM, null);
});

test('Madrid: un presupuesto insuficiente conserva la ruta rápida sin acceder al motor nativo', async () => {
  const { createRouteService } = await api;
  const service = createRouteService({
    loadGraph: graph,
    hasCoverage: () => true,
    getAddon: () => assert.fail('El presupuesto debe comprobarse antes de acceder al motor nativo'),
    cityShadowMaxCalls: 1,
  });
  const input = { ...await request(), graph: 'madrid', shadePreference: 1 };
  await assert.rejects(service.plan(input), { status: 422, message: /trayecto más corto/ });
  const quick = await service.plan({ ...input, mode: 'fastest' });
  assert.ok(Math.abs(quick.lengthM - 100) < 1e-6);
});
