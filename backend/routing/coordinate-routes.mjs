import {project,unproject} from '../experiments/shadow-routing/core.mjs';
import {createCompactRouter} from '../experiments/shadow-routing/compact-routing.mjs';
import {snapRoutePoints,edgeSection,pointOnEdge} from './snap-points.mjs';
import {evaluateVictorExposure} from './victor-adapter.mjs';

export function validateCoordinateRequest(r){
  const valid=p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=85&&Math.abs(p.lon)<=180;
  if(!valid(r.origin)||!valid(r.destination))throw new Error('Origen y destino deben contener latitud y longitud validas');
  if(!['local','campus','madrid'].includes(r.graph||'campus')||!['fastest','shade'].includes(r.mode||'shade'))throw new Error('Grafo o tipo de ruta invalido');
  if(typeof r.at!=='string'||!/(Z|[+-]\d\d:\d\d)$/.test(r.at)||!Number.isFinite(Date.parse(r.at))||Date.parse(r.at)<0)throw new Error('at debe ser una fecha ISO con zona horaria');
  const speedMps=r.speedMps??1.4,shadePreference=r.shadePreference??.5;
  if(!Number.isFinite(speedMps)||speedMps<.5||speedMps>2.5||!Number.isFinite(shadePreference)||shadePreference<0||shadePreference>1)throw new Error('Velocidad o preferencia de sombra invalida');
  if((r.mode||'shade')==='shade'&&(!r.sun||!Number.isFinite(r.sun.elevationDeg)||Math.abs(r.sun.elevationDeg)>90||!Number.isFinite(r.sun.azimuthDeg)||r.sun.azimuthDeg<0||r.sun.azimuthDeg>=360))throw new Error('Posicion solar invalida');
  return {kind:'coordinates',origin:r.origin,destination:r.destination,graph:r.graph||'campus',mode:r.mode||'shade',at:r.at,sun:r.sun,shadePreference,speedMps};
}

const emptyRoute={lengthM:0,shadeM:0,sunM:0,shadeFraction:0,cost:0,edgeIndices:[],visited:0};
const missingShade=(city=false)=>Object.assign(new Error(
  city?'No hay un recorrido con datos de sombra suficientes.':'No hay un recorrido con datos de sombra suficientes. Puedes usar la ruta rápida.'
),{status:422});
const shadeBudgetExceeded=()=>Object.assign(new Error('La zona de cálculo de sombra es demasiado amplia. Prueba con un trayecto más corto.'),{status:422});

// Al 100 % el coste no impone una distancia máxima: una vuelta enorme con
// poco sol podría ganar. Madrid usa una zona explícita alrededor del trayecto
// y calcula el mejor camino cubierto dentro de ella.
function cityShadowScope(base,snapped,fastest,hasCoverage,sun,maxCalls){
  const graph=snapped.graph;
  const length=fastest.lengthM;
  const limits=[length+Math.min(500,Math.max(100,length*.5)),length+Math.min(200,Math.max(50,length*.2)),length];
  const start=project(snapped.snapped.origin.coordinate.lat,snapped.snapped.origin.coordinate.lon,base.config.center);
  const end=project(snapped.snapped.destination.coordinate.lat,snapped.snapped.destination.coordinate.lon,base.config.center);
  const groups=limits.map(()=>({indices:[],sampleUpperBound:0}));
  base.edges.forEach((edge,index)=>{
    if(edge.shadowUnsupported)return;
    const partial=index===snapped.snapped.origin.index||index===snapped.snapped.destination.index;
    // La elipse es convexa: si incluye los vértices, incluye toda la arista.
    // Las aristas de enganche admiten sus secciones cortadas en los extremos.
    let extent=0,samples=0;
    if(!partial){
      for(const [x,y] of edge.geometry){
        extent=Math.max(extent,Math.hypot(x-start[0],y-start[1])+Math.hypot(x-end[0],y-end[1]));
        if(extent>limits[0]+1e-6)return;
      }
    }
    for(let i=1;i<edge.geometry.length;i++){
      const a=edge.geometry[i-1],b=edge.geometry[i];
      samples+=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/16);
    }
    groups.forEach((group,i)=>{
      if(group.sampleUpperBound>maxCalls||extent>limits[i]+1e-6)return;
      group.sampleUpperBound+=samples;
      if(group.sampleUpperBound<=maxCalls)group.indices.push(index);
    });
  });
  const scope=groups.findIndex(group=>group.sampleUpperBound<=maxCalls);
  if(scope===-1)throw shadeBudgetExceeded();
  const indices=groups[scope].indices;
  const coverage=evaluateVictorExposure({...base,edges:indices.map(i=>base.edges[i])},sun,()=>0,hasCoverage,{maxCalls});
  const covered=indices.filter((_,i)=>coverage.exposure[i].cost!==null);
  const available=new Set(covered);
  const coveredEdges=graph.edges.map(edge=>available.has(edge.originalIndex)
    ?{lengthM:edge.lengthM,shadeM:0,sunM:edge.lengthM,unknownM:0,cost:edge.lengthM}:null);
  if(!createCompactRouter(graph.edges,coveredEdges).search(snapped.source,snapped.target,{mode:'distance'}))throw missingShade(true);
  return {covered,scopeM:limits[scope],unknownEdges:coverage.unknownEdges};
}

export function createCoordinateRouteService({loadGraph,getAddon,hasCoverage,cityShadowMaxCalls=6000}) {
  // Una entrada por cache: el worker mantiene inmutables el grafo y el manifest.
  let snapshot=null,prepared=null,coverageCache=null;
  async function planCoordinates(r){
    const base=await loadGraph(r.graph);
    if(prepared?.base!==base){coverageCache=null;snapshot=null;}
    const endpoints=JSON.stringify([r.origin.lat,r.origin.lon,r.destination.lat,r.destination.lon]);
    if(prepared?.base!==base||prepared.endpoints!==endpoints)prepared={base,endpoints,snapped:snapRoutePoints(base,r.origin,r.destination)};
    if(prepared.fastest===undefined){
      const options=r.graph==='madrid'?{mode:'distance'}:{mode:'distance',maxVisited:250000};
      const findFastest=points=>points.source===points.target?emptyRoute:
        createCompactRouter(points.graph.edges).search(points.source,points.target,options);
      prepared.fastest=findFastest(prepared.snapped);
      if(!prepared.fastest&&r.graph==='madrid'){
        const connected=snapRoutePoints(base,r.origin,r.destination,100,{preferConnected:true});
        if(connected&&(connected.snapped.origin.index!==prepared.snapped.snapped.origin.index||
          connected.snapped.destination.index!==prepared.snapped.snapped.destination.index)){
          prepared.snapped=connected;
          prepared.fastest=findFastest(connected);
        }
      }
    }
    if(!prepared.fastest)throw Object.assign(new Error('No hay un recorrido peatonal conectado entre estos puntos.'),{status:422});
    const snapped=prepared.snapped,graph=snapped.graph;
    const fastest=prepared.fastest;
    const timeSeconds=Date.parse(r.at)/1000,slot=Math.floor(timeSeconds/1800),nextChange=(slot+1)*1800;
    let exposure,shadow,route;
    if(r.mode==='fastest'||r.shadePreference===0){
      // Solo longitudes: estos ceros internos no se publican como exposicion.
      route=fastest;
      shadow={provider:'not-evaluated',calls:0,cacheHit:false};
    }else if(r.sun.elevationDeg<=0){
      route={...fastest,sunM:0,shadeM:fastest.lengthM,shadeFraction:fastest.lengthM?1:0};
      shadow={provider:'night',calls:0,cacheHit:false};
    }else if(r.graph==='madrid'&&snapped.source!==snapped.target){
      const key=JSON.stringify(['madrid',slot,r.sun,prepared.endpoints]),cacheHit=snapshot?.key===key;
      if(!cacheHit){
        const scope=cityShadowScope(base,snapped,fastest,hasCoverage,r.sun,cityShadowMaxCalls);
        const addon=await getAddon();
        const value=evaluateVictorExposure({...base,edges:scope.covered.map(i=>base.edges[i])},r.sun,
          (...args)=>addon.getShadow(...args),hasCoverage,{maxCalls:cityShadowMaxCalls});
        const scoped=[];
        scope.covered.forEach((index,i)=>{scoped[index]=value.exposure[i];});
        snapshot={key,exposure:scoped,calls:value.calls,scopeM:scope.scopeM,unknownEdges:scope.unknownEdges};
      }
      exposure=snapshot.exposure;
      shadow={provider:'victor-native',calls:cacheHit?0:snapshot.calls,cacheHit,unknownEdges:snapshot.unknownEdges,scope:'corridor',scopeM:snapshot.scopeM};
    }else if(snapped.source===snapped.target){
      route=emptyRoute;
      shadow={provider:'not-evaluated',calls:0,cacheHit:false};
    }else{
      // Primero busca una cota usando solo cobertura y distancias, sin GPU.
      // Coste <= longitud; si w<1, ninguna mejora puede medir mas de L/(1-w).
      // La cobertura no depende del sol: no se vuelve a recorrer el campus.
      if(!coverageCache)coverageCache=evaluateVictorExposure(base,r.sun,()=>0,hasCoverage);
      const coverage=coverageCache;
      if(prepared.candidate===undefined){
        const splitCoverage=graph.edges.map(e=>{const x=coverage.exposure[e.originalIndex];return {...x,lengthM:e.lengthM,shadeM:0,sunM:e.lengthM,unknownM:x.unknownM*e.lengthFraction};});
        prepared.candidate=snapped.source===snapped.target?{lengthM:0}:createCompactRouter(graph.edges,splitCoverage).search(snapped.source,snapped.target,{mode:'distance',maxVisited:250000});
      }
      const candidate=prepared.candidate;
      if(!candidate)throw missingShade();
      const bound=r.shadePreference<1?candidate.lengthM/(1-r.shadePreference):Infinity;
      const start=project(snapped.snapped.origin.coordinate.lat,snapped.snapped.origin.coordinate.lon,base.config.center);
      const indices=[];
      base.edges.forEach((e,i)=>{
        const mid=pointOnEdge(e,.5),partial=i===snapped.snapped.origin.index||i===snapped.snapped.destination.index;
        if(coverage.exposure[i].cost!==null&&(partial||e.lengthM<=bound+1e-6)&&Math.hypot(mid[0]-start[0],mid[1]-start[1])<=bound+e.lengthM/2+1e-6)indices.push(i);
      });
      const key=JSON.stringify(['coordinates',r.graph,slot,r.sun,indices]),cacheHit=snapshot?.key===key;
      if(!cacheHit){
        const addon=await getAddon(),value=evaluateVictorExposure({...base,edges:indices.map(i=>base.edges[i])},r.sun,(...args)=>addon.getShadow(...args),hasCoverage);
        const scoped=base.edges.map(e=>({lengthM:e.lengthM,shadeM:0,sunM:0,unknownM:e.lengthM,cost:null}));
        indices.forEach((index,i)=>{scoped[index]=value.exposure[i];});
        snapshot={key,exposure:scoped,calls:value.calls,unknownEdges:coverage.unknownEdges};
      }
      exposure=snapshot.exposure;shadow={provider:'victor-native',calls:cacheHit?0:snapshot.calls,cacheHit,unknownEdges:snapshot.unknownEdges};
    }
    let splitExposure;
    if(!route){
      splitExposure=graph.edges.map(e=>{
        const original=exposure[e.originalIndex],f=e.lengthFraction;
        if(!original||original.cost===null)return null;
        return {lengthM:e.lengthM,shadeM:original.shadeM*f,sunM:original.sunM*f,unknownM:original.unknownM*f,cost:original.cost*f};
      });
      route=createCompactRouter(graph.edges,splitExposure).search(snapped.source,snapped.target,
        {shadePreference:r.shadePreference,...(r.graph==='madrid'?{}:{maxVisited:250000})});
      if(!route)throw missingShade(r.graph==='madrid');
    }
    let comparison=null;
    if(r.mode==='shade'){
      const samePath=fastest.edgeIndices.length===route.edgeIndices.length&&fastest.edgeIndices.every((e,i)=>e===route.edgeIndices[i]);
      const known=shadow.provider==='night'||Boolean(splitExposure&&fastest.edgeIndices.every(i=>splitExposure[i]&&splitExposure[i].unknownM<1e-7));
      const sunM=shadow.provider==='night'?0:known?fastest.edgeIndices.reduce((n,i)=>n+splitExposure[i].sunM,0):null;
      const shadeM=known?fastest.lengthM-sunM:null;
      comparison={samePath,reason:shadow.provider==='night'?'night':r.shadePreference===0?'preference-zero':!known?'coverage-limited':samePath?'same-optimum':'different',
        fastest:known?{lengthM:fastest.lengthM,sunM,shadeM,shadeFraction:fastest.lengthM?shadeM/fastest.lengthM:0}:null,
        savedSunM:known?sunM-route.sunM:null,extraDistanceM:route.lengthM-fastest.lengthM};
    }
    const geo=xy=>unproject(xy[0],xy[1],base.config.center),geometry=[],stageGeometry=[];
    let remaining=(nextChange-timeSeconds)*r.speedMps,stageM=0,position=snapped.snapped.origin.coordinate;
    for(let k=0;k<route.edgeIndices.length;k++){
      const e=graph.edges[route.edgeIndices[k]],forward=route.nodes[k]===e.source;
      geometry.push(...(forward?e.geometry:[...e.geometry].reverse()).map(geo));
      if(remaining>1e-8){const length=Math.min(e.lengthM,remaining),fraction=length/e.lengthM,from=forward?0:1,to=forward?fraction:1-fraction;stageGeometry.push(...edgeSection(e,from,to).map(geo));position=geo(pointOnEdge(e,to));remaining-=length;stageM+=length;}
    }
    if(!geometry.length)geometry.push(snapped.snapped.origin.coordinate);
    return {mode:r.mode,graph:r.graph,at:r.at,shadePreference:r.shadePreference,comparison,lengthM:route.lengthM,durationSeconds:route.lengthM/r.speedMps,
      shadeM:shadow.provider!=='not-evaluated'?route.shadeM:null,sunM:shadow.provider!=='not-evaluated'?route.sunM:null,shadeFraction:shadow.provider!=='not-evaluated'?route.shadeFraction:null,
      cost:r.mode==='fastest'?route.lengthM:(1-r.shadePreference)*route.lengthM+r.shadePreference*route.sunM,geometry,stageGeometry,stageLengthM:stageM,positionAtStageEnd:position,
      nextRecalculateAt:new Date(nextChange*1000).toISOString(),stageEndAt:new Date((timeSeconds+stageM/r.speedMps)*1000).toISOString(),
      snapped:snapped.snapped,shadow:{...shadow,frameStartsAt:new Date(slot*1800*1000).toISOString(),limitations:['Sombra media por tramo; accesos desde los puntos originales no validados','Ruta estimada con la foto solar actual; hay que actualizar en la siguiente franja',
        ...(shadow.scope==='corridor'?['Alternativa optimizada entre los caminos con sombra calculable dentro de la zona analizada']:[])]}};
  }
  return {plan: input=>planCoordinates(validateCoordinateRequest(input))};
}
