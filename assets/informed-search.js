const MAP = {
  // name: [x, y, label dx, label dy, anchor, straight-line distance to Bucharest]
  Arad: [45, 150, 16, 22, 'start', 366], Zerind: [70, 85, 16, 5, 'start', 374], Oradea: [110, 30, 16, 2, 'start', 380],
  Timisoara: [55, 250, 16, -6, 'start', 329], Lugoj: [160, 290, 0, 28, 'middle', 244], Sibiu: [230, 150, -12, 24, 'end', 253],
  Fagaras: [370, 130, 0, -18, 'middle', 176], 'Rimnicu Vilcea': [275, 220, -16, 8, 'end', 193], Pitesti: [400, 235, 8, -16, 'start', 100],
  Craiova: [310, 320, 0, 28, 'middle', 160], Bucharest: [560, 270, 0, 30, 'middle', 0],
};
const ROADS = [['Arad', 'Zerind', 75], ['Arad', 'Sibiu', 140], ['Arad', 'Timisoara', 118], ['Zerind', 'Oradea', 71], ['Oradea', 'Sibiu', 151], ['Timisoara', 'Lugoj', 111], ['Sibiu', 'Fagaras', 99], ['Sibiu', 'Rimnicu Vilcea', 80], ['Rimnicu Vilcea', 'Pitesti', 97], ['Rimnicu Vilcea', 'Craiova', 146], ['Craiova', 'Pitesti', 138], ['Fagaras', 'Bucharest', 211], ['Pitesti', 'Bucharest', 101]];

// Best-first search that records a frame after every step.
function search(kind, start = 'Arad', goal = 'Bucharest') {
  const h = n => MAP[n][5], f = (g, n) => kind === 'greedy' ? h(n) : g + h(n);
  const reached = { [start]: { n: start, g: 0, f: f(0, start), parent: null } };
  let frontier = [start]; const expanded = [], frames = [];
  const path = n => { const p = []; for (; n; n = reached[n].parent) p.unshift(n); return p; };
  const snap = (cur, note, done) => frames.push({ cur, note, done: !!done, expanded: [...expanded], path: cur ? path(cur) : [], frontier: frontier.map(n => ({ ...reached[n] })).sort((a, b) => a.f - b.f) });
  snap(null, `The frontier holds only the start city, ${start}.`);
  while (frontier.length) {
    frontier.sort((a, b) => reached[a].f - reached[b].f);
    const cur = frontier.shift(), g = reached[cur].g;
    if (cur === goal) { snap(cur, `${goal} has the lowest f, so it is taken from the frontier. The search stops here with a path cost of ${g}.`, true); return { frames, path: path(goal), cost: g }; }
    if (!expanded.includes(cur)) expanded.push(cur);
    const added = [], better = [], worse = [];
    for (const [a, b, c] of ROADS) {
      const m = a === cur ? b : b === cur ? a : null; if (!m) continue;
      const ng = g + c;
      if (!reached[m] || ng < reached[m].g) { (reached[m] ? better : added).push(reached[m] ? `${m} (${reached[m].g} becomes ${ng})` : m); reached[m] = { n: m, g: ng, f: f(ng, m), parent: cur }; if (!frontier.includes(m)) frontier.push(m); }
      else if (m !== reached[cur].parent) worse.push(m);
    }
    snap(cur, `${cur} has the lowest f, so expand it.` + (added.length ? ` Add ${added.join(', ')}.` : '') + (better.length ? ` Found a cheaper route to ${better.join(', ')}.` : '') + (worse.length ? ` The route to ${worse.join(', ')} is no better than the one we have, so ignore it.` : ''));
  }
}
if (typeof module !== 'undefined') module.exports = { search, MAP, ROADS };
if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id); let kind = 'astar', i = 0, run = search(kind);
  const draw = () => {
    const F = run.frames[i], front = F.frontier.map(x => x.n), on = (a, b) => F.path.some((p, k) => k && ((F.path[k - 1] === a && p === b) || (F.path[k - 1] === b && p === a)));
    $('map').innerHTML = ROADS.map(([a, b]) => `<line class="edge${on(a, b) ? ' on' : ''}" x1="${MAP[a][0]}" y1="${MAP[a][1]}" x2="${MAP[b][0]}" y2="${MAP[b][1]}"/>`).join('')
      + ROADS.map(([a, b, c]) => `<text class="q halo" font-size="13" text-anchor="middle" x="${(MAP[a][0] + MAP[b][0]) / 2}" y="${(MAP[a][1] + MAP[b][1]) / 2 + 4}">${c}</text>`).join('')
      + Object.entries(MAP).map(([n, [x, y, dx, dy, anchor, h]]) => `<circle class="node ${n === F.cur ? 'current' : front.includes(n) ? 'frontier' : F.expanded.includes(n) ? 'expanded' : ''}" cx="${x}" cy="${y}" r="9"/><text class="halo" font-size="14" text-anchor="${anchor}" x="${x + dx}" y="${y + dy}">${n} <tspan class="q">${h}</tspan></text>`).join('');
    $('note').textContent = F.note;
    $('frontier').innerHTML = F.frontier.map(x => `<tr><td>${x.n}</td><td>${x.g}</td><td>${MAP[x.n][5]}</td><td>${x.f}</td></tr>`).join('') || '<tr><td colspan="4">Empty</td></tr>';
    $('step').textContent = `Step ${i} of ${run.frames.length - 1}`; $('prev').disabled = $('restart').disabled = !i; $('next').disabled = i === run.frames.length - 1;
    for (const k of ['astar', 'greedy']) $('run-' + k).setAttribute('aria-pressed', k === kind);
  };
  $('next').onclick = () => { i++; draw(); }; $('prev').onclick = () => { i--; draw(); }; $('restart').onclick = () => { i = 0; draw(); };
  for (const k of ['astar', 'greedy']) $('run-' + k).onclick = () => { kind = k; run = search(k); i = 0; draw(); };
  draw();
}
