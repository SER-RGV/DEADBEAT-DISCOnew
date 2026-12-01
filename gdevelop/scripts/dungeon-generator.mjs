// DEADBEAT DISCO — hybrid dungeon graph generator
// Pure deterministic ES module: authored room templates + procedural graph, rotation and encounter assignment.
const ROOM_TEMPLATES = Object.freeze({
  start: ["vestibule", "square"],
  combat: ["dancefloor", "service-hall", "square"],
  elite: ["arena", "service-hall"],
  treasure: ["vault", "alcove"],
  rest: ["lounge", "square"],
  boss: ["infernal-arena"]
});
function hashSeed(value) {
  const text = String(value ?? 0);
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function makeRandom(seed) {
  let state = hashSeed(seed) || 0x6d2b79f5;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const DIRECTIONS = [
  { id: "N", dx: 0, dy: -1, opposite: "S" },
  { id: "E", dx: 1, dy: 0, opposite: "W" },
  { id: "S", dx: 0, dy: 1, opposite: "N" },
  { id: "W", dx: -1, dy: 0, opposite: "E" }
];
function farthestFromStart(nodes, startKey) {
  const byKey = new Map(nodes.map(node => [node.key, node]));
  const distance = new Map([[startKey, 0]]), queue = [startKey];
  for (let i = 0; i < queue.length; i++) {
    const node = byKey.get(queue[i]);
    for (const link of node.links) if (!distance.has(link.to)) {
      distance.set(link.to, distance.get(node.key) + 1); queue.push(link.to);
    }
  }
  return [...distance.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
}
export function generateDungeon(seed = 1, floor = 0, width = 3, height = 3) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 2 || height < 2 || width * height > 36) {
    throw new RangeError("Dungeon dimensions must be integers between 2x2 and 6x6.");
  }
  const rng = makeRandom((hashSeed(seed) ^ Math.imul(floor + 1, 0x9e3779b1)) >>> 0);
  const nodes = [];
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    nodes.push({ key: `f${floor}-r${y * width + x}`, x, y, links: [], type: "combat", template: null, rotation: 0 });
  }
  const byCell = (x, y) => nodes.find(n => n.x === x && n.y === y);
  const visited = new Set([nodes[0].key]), frontier = [];
  const addFrontier = node => {
    for (const d of DIRECTIONS) {
      const next = byCell(node.x + d.dx, node.y + d.dy);
      if (next && !visited.has(next.key) && !frontier.some(f => f.from === node.key && f.to === next.key)) {
        frontier.push({ from: node.key, to: next.key, side: d.id, opposite: d.opposite });
      }
    }
  };
  addFrontier(nodes[0]);
  while (frontier.length) {
    const edge = frontier.splice(Math.floor(rng() * frontier.length), 1)[0];
    if (visited.has(edge.to)) continue;
    const from = nodes.find(n => n.key === edge.from), to = nodes.find(n => n.key === edge.to);
    from.links.push({ side: edge.side, to: to.key });
    to.links.push({ side: edge.opposite, to: from.key });
    visited.add(to.key); addFrontier(to);
  }
  const possible = [];
  for (const node of nodes) for (const d of DIRECTIONS) {
    const next = byCell(node.x + d.dx, node.y + d.dy);
    if (next && node.key < next.key && !node.links.some(l => l.to === next.key)) {
      possible.push({ node, next, side: d.id, opposite: d.opposite });
    }
  }
  for (let i = 0; i < Math.min(2, possible.length); i++) {
    const edge = possible.splice(Math.floor(rng() * possible.length), 1)[0];
    edge.node.links.push({ side: edge.side, to: edge.next.key });
    edge.next.links.push({ side: edge.opposite, to: edge.node.key });
  }
  const bossKey = farthestFromStart(nodes, nodes[0].key);
  const shuffled = nodes.filter(n => n.key !== nodes[0].key && n.key !== bossKey);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  nodes[0].type = "start";
  nodes.find(n => n.key === bossKey).type = "boss";
  if (shuffled[0]) shuffled[0].type = "rest";
  if (shuffled[1]) shuffled[1].type = "treasure";
  if (shuffled[2]) shuffled[2].type = "elite";
  for (const node of nodes) {
    const options = ROOM_TEMPLATES[node.type];
    node.template = options[Math.floor(rng() * options.length)];
    node.rotation = Math.floor(rng() * 4) * 90;
    node.links.sort((a, b) => DIRECTIONS.findIndex(d => d.id === a.side) - DIRECTIONS.findIndex(d => d.id === b.side));
  }
  return { seed: hashSeed(seed), floor, width, height, start: nodes[0].key, boss: bossKey, nodes };
}
export function validateDungeon(plan) {
  if (!plan || !Array.isArray(plan.nodes) || plan.nodes.length !== plan.width * plan.height) throw new Error("Dungeon node count does not match dimensions.");
  const byKey = new Map(plan.nodes.map(node => [node.key, node]));
  if (byKey.size !== plan.nodes.length) throw new Error("Duplicate room key.");
  const opposite = { N: "S", E: "W", S: "N", W: "E" };
  for (const node of plan.nodes) {
    const sides = new Set();
    for (const link of node.links) {
      if (sides.has(link.side)) throw new Error(`Duplicate door side in ${node.key}.`);
      sides.add(link.side);
      const target = byKey.get(link.to);
      if (!target || !target.links.some(back => back.to === node.key && back.side === opposite[link.side])) {
        throw new Error(`Non-reciprocal link ${node.key} -> ${link.to}.`);
      }
    }
  }
  const reached = new Set([plan.start]), queue = [plan.start];
  for (let i = 0; i < queue.length; i++) for (const link of byKey.get(queue[i]).links) {
    if (!reached.has(link.to)) { reached.add(link.to); queue.push(link.to); }
  }
  if (reached.size !== plan.nodes.length) throw new Error("Dungeon graph is disconnected.");
  if (plan.nodes.filter(n => n.type === "start").length !== 1 || plan.nodes.filter(n => n.type === "boss").length !== 1) {
    throw new Error("Dungeon must contain exactly one start and one boss room.");
  }
  return true;
}
