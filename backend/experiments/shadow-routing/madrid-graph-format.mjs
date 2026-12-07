import { project } from './core.mjs';

const FORMAT = 'sombrapp-madrid-v1';
const FORWARD = 1;
const REVERSE = 2;
const SHADOW_UNSUPPORTED = 4;

export function encodeMadridGraph(graph) {
  const { nodes, edges, ...metadata } = graph;
  const byId = new Map(nodes.map((node, index) => [node.id, index]));
  return {
    ...metadata,
    format: FORMAT,
    nodes: nodes.map(({ id, lat, lon }) => [Number(id), lat, lon]),
    edges: edges.map(edge => [
      byId.get(edge.source),
      byId.get(edge.target),
      (edge.forward ? FORWARD : 0) | (edge.reverse ? REVERSE : 0) | (edge.shadowUnsupported ? SHADOW_UNSUPPORTED : 0),
    ]),
  };
}

export function decodeMadridGraph(graph) {
  if (graph.format !== FORMAT) return graph;
  const { format, nodes, edges, ...metadata } = graph;
  const vertices = nodes.map(([id, lat, lon]) => ({ id: String(id), xy: project(lat, lon, metadata.config.center) }));
  const connections = edges.map(([fromIndex, toIndex, flags], originalIndex) => {
    const from = vertices[fromIndex];
    const to = vertices[toIndex];
    return {
      source: from.id,
      target: to.id,
      geometry: [from.xy, to.xy],
      lengthM: Math.hypot(to.xy[0] - from.xy[0], to.xy[1] - from.xy[1]),
      forward: Boolean(flags & FORWARD),
      reverse: Boolean(flags & REVERSE),
      shadowUnsupported: Boolean(flags & SHADOW_UNSUPPORTED),
      originalIndex,
      lengthFraction: 1,
    };
  });
  return { ...metadata, nodes: vertices, edges: connections };
}
