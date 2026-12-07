import {project,unproject} from '../experiments/shadow-routing/core.mjs';

const gridCellM = 128;
const edgeIndexes = new WeakMap();
const componentIndexes = new WeakMap();

function getEdgeIndex(graph) {
  const cached = edgeIndexes.get(graph);
  if (cached) return cached;

  const cells = new Map(), wideEdges = [];
  graph.edges.forEach((edge, index) => {
    if (!edge.forward && !edge.reverse) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [x, y] of edge.geometry) {
      minX = Math.min(minX, Math.floor(x / gridCellM));
      minY = Math.min(minY, Math.floor(y / gridCellM));
      maxX = Math.max(maxX, Math.floor(x / gridCellM));
      maxY = Math.max(maxY, Math.floor(y / gridCellM));
    }
    if ((maxX - minX + 1) * (maxY - minY + 1) > 4096) {
      wideEdges.push(index);
      return;
    }
    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        const key = `${x},${y}`;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(index);
      }
    }
  });
  const edgeIndex = { cells, wideEdges };
  edgeIndexes.set(graph, edgeIndex);
  return edgeIndex;
}

function nearbyEdgeIndices(graph, [px, py], radius) {
  const { cells, wideEdges } = getEdgeIndex(graph);
  const indices = new Set(wideEdges);
  for (let x = Math.floor((px - radius) / gridCellM); x <= Math.floor((px + radius) / gridCellM); x++) {
    for (let y = Math.floor((py - radius) / gridCellM); y <= Math.floor((py + radius) / gridCellM); y++) {
      for (const index of cells.get(`${x},${y}`) ?? []) indices.add(index);
    }
  }
  // Mantiene el desempate por orden del grafo, incluso entre celdas distintas.
  return [...indices].sort((a, b) => a - b);
}

function getComponents(graph) {
  const cached = componentIndexes.get(graph);
  if (cached) return cached;

  const indices = new Map(), parents = new Uint32Array(graph.nodes.length);
  graph.nodes.forEach((node, index) => {
    indices.set(node.id, index);
    parents[index] = index;
  });
  const sizes = new Uint32Array(parents.length).fill(1);
  function root(index) {
    while (parents[index] !== index) {
      parents[index] = parents[parents[index]];
      index = parents[index];
    }
    return index;
  }
  for (const edge of graph.edges) {
    if (!edge.forward && !edge.reverse) continue;
    let a = root(indices.get(edge.source)), b = root(indices.get(edge.target));
    if (a === b) continue;
    if (sizes[a] < sizes[b]) [a, b] = [b, a];
    parents[b] = a;
    sizes[a] += sizes[b];
  }
  const roots = Uint32Array.from(graph.edges, edge => root(indices.get(edge.source)));
  const component = index => roots[index];
  componentIndexes.set(graph, component);
  return component;
}

// La conexión por componentes descarta islas. El cálculo de ruta sigue
// comprobando los sentidos antes de devolver un resultado.
function closestConnectedPair(graph, starts, ends) {
  const component = getComponents(graph);
  const destinationByComponent = new Map();
  for (const end of ends) {
    const key = component(end.index);
    if (!destinationByComponent.has(key)) destinationByComponent.set(key, end);
  }
  let best = null, distance = Infinity;
  for (const start of starts) {
    const end = destinationByComponent.get(component(start.index));
    if (end && start.distanceM + end.distanceM < distance) {
      best = [start, end];
      distance = start.distanceM + end.distanceM;
    }
  }
  return best;
}

export function pointOnEdge(edge,fraction){
  let remaining=edge.lengthM*fraction;
  for(let i=1;i<edge.geometry.length;i++){
    const a=edge.geometry[i-1],b=edge.geometry[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(remaining<=length||i===edge.geometry.length-1){const t=length?Math.max(0,Math.min(1,remaining/length)):0;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}
    remaining-=length;
  }
  return edge.geometry[0];
}
export function edgeSection(edge,from,to){
  const low=Math.min(from,to),high=Math.max(from,to),points=[pointOnEdge(edge,low)];let length=0;
  for(let i=1;i<edge.geometry.length-1;i++){const a=edge.geometry[i-1],b=edge.geometry[i];length+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(length>low*edge.lengthM&&length<high*edge.lengthM)points.push(b);}
  points.push(pointOnEdge(edge,high));return from>to?points.reverse():points;
}

// Divide las aristas elegidas, incluidas dos posiciones en la misma calle.
// Conserva sentidos y conexiones OSM: no inventa cruces geometricos.
export function snapRoutePoints(graph,origin,destination,maxDistanceM=100,{preferConnected=false}={}){
  const addedNodes=[],cuts=new Map();
  function candidates(point,label){
    const xy=project(point.lat,point.lon,graph.config.center),matches=[];
    for(const index of nearbyEdgeIndices(graph,xy,maxDistanceM)){
      const edge=graph.edges[index];let travelled=0,best=null;
      for(let i=1;i<edge.geometry.length;i++){
        const a=edge.geometry[i-1],b=edge.geometry[i],dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
        if(!length)continue;
        const t=Math.max(0,Math.min(1,((xy[0]-a[0])*dx+(xy[1]-a[1])*dy)/(length*length)));
        const d=Math.hypot(xy[0]-a[0]-dx*t,xy[1]-a[1]-dy*t);
        if(!best||d<best.distanceM)best={index,fraction:(travelled+t*length)/edge.lengthM,distanceM:d};
        travelled+=length;
      }
      if(best&&best.distanceM<=maxDistanceM)matches.push(best);
    }
    if(!matches.length){
      const area=graph.config.coverageLabel??'Ciudad Universitaria';
      throw Object.assign(new Error(`${label}: no hay un camino disponible a menos de ${maxDistanceM} m. Zona disponible: ${area}.`),{status:422});
    }
    return matches.sort((a,b)=>a.distanceM-b.distanceM||a.index-b.index);
  }
  function attach(best,label){
    const edge=graph.edges[best.index];let id;
    if(best.fraction<1e-8)id=edge.source;
    else if(best.fraction>1-1e-8)id=edge.target;
    else{
      if(!cuts.has(best.index))cuts.set(best.index,[]);
      const list=cuts.get(best.index),same=list.find(c=>Math.abs(c.fraction-best.fraction)<1e-8);
      if(same)id=same.id;
      else{
        id=`__route_${label}__`;
        while(graph.nodes.some(node=>node.id===id)||addedNodes.some(node=>node.id===id))id+='_';
        list.push({id,fraction:best.fraction});addedNodes.push({id,xy:pointOnEdge(edge,best.fraction)});
      }
    }
    const p=pointOnEdge(edge,best.fraction);
    return {...best,node:id,coordinate:unproject(p[0],p[1],graph.config.center)};
  }
  const starts=candidates(origin,'Origen'),ends=candidates(destination,'Destino');
  const pair=preferConnected?closestConnectedPair(graph,starts,ends):[starts[0],ends[0]];
  if(!pair)return null;
  const start=attach(pair[0],'Origen'),end=attach(pair[1],'Destino'),edges=[];
  graph.edges.forEach((edge,index)=>{
    if(!cuts.has(index)){
      edges.push(edge.originalIndex===index&&edge.lengthFraction===1?edge:{...edge,originalIndex:index,lengthFraction:1});
      return;
    }
    const points=[{id:edge.source,fraction:0},...(cuts.get(index)||[]).sort((a,b)=>a.fraction-b.fraction),{id:edge.target,fraction:1}];
    for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i];edges.push({...edge,source:a.id,target:b.id,lengthM:edge.lengthM*(b.fraction-a.fraction),geometry:edgeSection(edge,a.fraction,b.fraction),originalIndex:index,lengthFraction:b.fraction-a.fraction});}
  });
  const nodes=addedNodes.length?graph.nodes.concat(addedNodes):graph.nodes;
  return {graph:{...graph,nodes,edges},source:start.node,target:end.node,snapped:{origin:start,destination:end}};
}
