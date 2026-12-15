'use strict';
/* global __dirname */
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
function load(name){
  const filename=path.resolve(__dirname,'../src/components',name+'.ts');
  const exports={};
  const code=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  new Function('exports','require',code)(exports,name=>name.startsWith('./')?load(name.slice(2)):require(name));
  return exports;
}
const {buildRouteRequest,fetchRoute}=load('route-api');
const {calculateSunPosition}=load('point-shadow-query');
const {routeOverlayScript}=load('route-map-overlay');
const {routeComparisonText}=load('route-comparison');
const origin={lat:40.45,lon:-3.73},destination={lat:40.451,lon:-3.731};
test('comparacion: explica coincidencias, noche, cobertura y ahorro sin inventar sombra',()=>{
  const text=comparison=>routeComparisonText({comparison});
  assert.match(text({samePath:true,reason:'same-optimum'}),/coinciden/);
  assert.match(routeComparisonText({
    comparison: {samePath:true,reason:'same-optimum'},
    shadow: {scope:'corridor'},
  }),/entre los caminos analizados/i);
  assert.match(text({reason:'night'}),/No hay sol/);
  assert.match(text({reason:'preference-zero'}),/sin consultar sombras/);
  assert.match(text({reason:'coverage-limited'}),/no se puede comparar/);
  assert.match(text({samePath:false,reason:'different',savedSunM:65.08,extraDistanceM:1.98}),/evita 65 m al sol y añade 2 m/);
  assert.equal(routeComparisonText({}),'');
});
test('rutas: grafo de Madrid, peso inicial 50%, salida local y sol fijo en la franja de media hora',()=>{
  const r=buildRouteRequest(origin,destination,'2026-06-21','12:24','shade');
  assert.equal(r.shadePreference,.5);assert.equal(r.graph,'madrid');
  assert.equal(new Date(r.at).getHours(),12);
  const frame=new Date(Math.floor(Date.parse(r.at)/1800000)*1800000),sun=calculateSunPosition(frame,origin.lat,origin.lon);
  assert.deepEqual(r.sun,{elevationDeg:sun.elevation,azimuthDeg:sun.azimuth});
  assert.throws(()=>buildRouteRequest(origin,destination,'2026-02-30','12:00','shade'));
  assert.throws(()=>buildRouteRequest(origin,destination,'2026-06-21','25:00','shade'));
  assert.throws(()=>buildRouteRequest(origin,destination,'2026-06-21','12:00','shade',1.1));
});
test('rutas: POST transmite puntos y peso; los fallos del servidor se explican',async()=>{
  const request=buildRouteRequest(origin,destination,'2026-06-21','12:00','fastest');
  const result={geometry:[origin,destination],lengthM:150,durationSeconds:100};
  const route=await fetchRoute('http://local',request,undefined,async(url,options)=>{
    assert.equal(url,'http://local/api/routes');assert.equal(options.method,'POST');assert.deepEqual(JSON.parse(options.body),request);
    return {ok:true,json:async()=>result};
  });
  assert.deepEqual(route,result);
  await assert.rejects(fetchRoute('',request,undefined,async()=>({ok:false,json:async()=>({error:'Sin cobertura de sombra'})})),/Sin cobertura/);
  await assert.rejects(fetchRoute('',request,undefined,async()=>({ok:true,json:async()=>({})})),/incompleta/);
});
test('mapa: dibuja ambas alternativas, destaca la elegida y conecta los marcadores',()=>{
  const route={geometry:[origin,destination],snapped:{origin:{coordinate:origin},destination:{coordinate:destination}}};
  const lines=[],bounds=[],map={fitBounds:b=>bounds.push(b)};
  const L={polyline:(points,style)=>{lines.push({points,style});return {addTo:()=>({bindTooltip:()=>({getBounds:()=>points})})};}};
  new Function('L','map',routeOverlayScript({fastest:route,shaded:route,selected:'shade'},origin,destination))(L,map);
  assert.equal(lines.length,4);assert.equal(lines[0].style.color,'#1677b7');assert.equal(lines[1].style.color,'#258443');
  assert.equal(lines[1].style.weight,6);assert.equal(bounds.length,1);assert.equal(lines[2].style.dashArray,'5 5');
  assert.equal(routeOverlayScript(null),'');
});

test('rutas: selecciona el backend para web, iOS y Android y respeta la IP de red local', async () => {
  const filename = path.resolve(__dirname, '../src/constants/backend.ts');
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const runConfig = new Function('exports', 'require', 'process', code);
  const request = buildRouteRequest(origin, destination, '2026-06-21', '12:00', 'fastest');
  for (const [platform, configuredUrl, expectedUrl] of [
    ['web', undefined, 'http://localhost:3000'],
    ['ios', undefined, 'http://localhost:3000'],
    ['android', undefined, 'http://10.0.2.2:3000'],
    ['ios', ' http://192.168.1.20:3000/ ', 'http://192.168.1.20:3000'],
    ['android', 'http://192.168.1.20:3000', 'http://192.168.1.20:3000'],
  ]) {
    const config = {};
    runConfig(config, name => {
      assert.equal(name, 'react-native');
      return { Platform: { OS: platform } };
    }, { env: { EXPO_PUBLIC_BACKEND_URL: configuredUrl } });
    assert.equal(config.BACKEND_URL, expectedUrl, platform);
    await fetchRoute(config.BACKEND_URL, request, undefined, async (url, options) => {
      assert.equal(url, expectedUrl + '/api/routes', platform);
      assert.deepEqual(JSON.parse(options.body), request);
      return { ok: true, json: async () => ({ geometry: [origin, destination], lengthM: 150, durationSeconds: 100 }) };
    });
  }
});

test('rutas: conserva el mensaje del servidor y transmite la señal de cancelación', async () => {
  const request = buildRouteRequest(origin, destination, '2026-06-21', '12:00', 'shade');
  const controller = new AbortController();
  for (const [status, error] of [
    [422, 'No hay un recorrido con datos de sombra suficientes.'],
    [503, 'El motor de rutas está ocupado. Vuelve a intentarlo.'],
  ]) {
    await assert.rejects(
      fetchRoute('http://local', request, controller.signal, async (_url, options) => {
        assert.equal(options.signal, controller.signal);
        return { ok: false, status, json: async () => ({ error }) };
      }),
      { message: error },
    );
  }
});
