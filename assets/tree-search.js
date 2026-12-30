const KIDS = { A: ['B', 'C'], B: ['D', 'E'], C: ['F', 'G'], D: ['H', 'I'], E: ['J'], F: [], G: [], H: [], I: [], J: [] };
const AT = { A: [320, 36], B: [170, 116], C: [470, 116], D: [90, 196], E: [250, 196], F: [400, 196], G: [540, 196], H: [50, 276], I: [130, 276], J: [250, 276] };
const PARENT = {}; for (const p in KIDS) KIDS[p].forEach(k => PARENT[k] = p);
const GOAL = 'F', pathTo = n => n ? [...pathTo(PARENT[n]), n] : [], depth = n => pathTo(n).length - 1;
function traverse(kind, limit = Infinity, frames = [], prefix = '') {
  let front = ['A'], done = [];
  const list = () => front.length ? front.join(', ') : 'empty', add = (cur, note) => frames.push({ cur, done: [...done], front: [...front], note: prefix + note });
  add(null, 'The frontier holds only the start, A.');
  while (front.length) {
    const cur = front.shift(); if (cur === GOAL) { add(cur, `Take out F. It is the goal, so stop. The path is ${pathTo(cur).join(', ')}.`); return frames; }
    done.push(cur); const kids = depth(cur) < limit ? KIDS[cur] : [];
    front = kind === 'bfs' ? [...front, ...kids] : [...kids, ...front];
    add(cur, `Take out ${cur}. ` + (kids.length ? `Add ${kids.join(' and ')} at the ${kind === 'bfs' ? 'back' : 'front'}.` : KIDS[cur].length ? 'It is at the depth limit, so do not go deeper.' : 'It has no children.') + ` Frontier: ${list()}.`);
  }
  return frames;
}
function deepening() { const f = []; for (let l = 0; l <= 2; l++) traverse('dfs', l, f, `Limit ${l}. `); return f; }
const COST = [['S', 'A', 1], ['S', 'B', 5], ['S', 'C', 15], ['A', 'G', 10], ['B', 'G', 5], ['C', 'G', 5]], UAT = { S: [70, 150], A: [320, 40], B: [320, 150], C: [320, 260], G: [570, 150] };
function uniformCost() {
  const g = { S: 0 }, from = {}, frames = [], done = []; let front = ['S'];
  const path = n => n ? [...path(from[n]), n] : [], add = (cur, note) => frames.push({ ucs: true, cur, g: { ...g }, done: [...done], front: [...front], path: cur ? path(cur) : [], note: note + (front.length ? ` Frontier: ${front.map(n => `${n} (${g[n]})`).join(', ')}.` : '') });
  add(null, 'Start at S with cost 0.');
  while (front.length) {
    front.sort((a, b) => g[a] - g[b]); const cur = front.shift();
    if (cur === 'G') { add(cur, `Take out G with cost ${g.G}. It is the goal, so stop. The cheapest path is ${path('G').join(', ')}.`); return frames; }
    done.push(cur); const said = [];
    for (const [a, b, c] of COST) if (a === cur) { const n = g[cur] + c; if (g[b] === undefined) { g[b] = n; from[b] = cur; front.push(b); said.push(`add ${b} (${n})`); } else if (n < g[b]) { said.push(`${b} improves from ${g[b]} to ${n}`); g[b] = n; from[b] = cur; } }
    front.sort((a, b) => g[a] - g[b]); add(cur, `Take out ${cur}, the cheapest: ${said.join(', ')}.`);
  }
}
if (typeof module !== 'undefined') module.exports = { traverse, deepening, uniformCost };
else {
  const state = (f, n) => n === f.cur ? 'current' : f.front.includes(n) ? 'frontier' : f.done.includes(n) ? 'expanded' : '';
  const KEYS = legend([['current', 'Being expanded'], ['frontier', 'In the frontier'], ['expanded', 'Already expanded'], ['', 'Not found yet']]);
  const draw = f => (f.ucs
    ? svg(640, 300, 'Weighted graph from S to G', COST.map(([a, b]) => line(UAT[a], UAT[b], f.path.join('').includes(a + b) ? 'on' : '')).join('') + COST.map(([a, b, c]) => txt((UAT[a][0] + UAT[b][0]) / 2, (UAT[a][1] + UAT[b][1]) / 2 + 5, c, { cls: 'halo q' })).join('') + Object.keys(UAT).map(n => dot(...UAT[n], n, state(f, n))).join('') + txt(570, 192, 'goal', { cls: 'q', size: 14 }))
    : svg(640, 302, 'Search tree with root A and goal F', Object.keys(PARENT).map(k => line(AT[PARENT[k]], AT[k], f.cur && pathTo(f.cur).includes(k) ? 'on' : '')).join('') + Object.keys(AT).map(n => dot(...AT[n], n, state(f, n))).join('') + txt(400, 234, 'goal', { cls: 'q', size: 14 }))) + KEYS;
  if (document.getElementById('bfs-viz')) stepper('bfs-viz', { modes: { BFS: traverse('bfs') }, draw });
  if (document.getElementById('uninformed-viz')) stepper('uninformed-viz', { modes: { 'Depth-first': traverse('dfs'), 'Uniform-cost': uniformCost(), 'Iterative deepening': deepening() }, draw });
}
