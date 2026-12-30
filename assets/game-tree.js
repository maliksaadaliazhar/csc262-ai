const SIMPLE = [[5, 8, 6], [3, 9, 7], [10, 4, 2]], DEEP = [[[3, 5], [6, 9]], [[1, 2], [0, -1]]];
// Gives every node a name, a level and a position.
function layout(spec) {
  const nodes = []; let leaf = 0; const leaves = JSON.stringify(spec).match(/-?\d+/g).length;
  const walk = (s, level, parent) => { const n = { level, parent, kids: [] }; nodes.push(n); if (Array.isArray(s)) { n.kids = s.map(c => walk(c, level + 1, n)); n.x = (n.kids[0].x + n.kids[n.kids.length - 1].x) / 2; } else { n.value = s; n.x = 90 + 520 * (leaf++) / (leaves - 1); } n.y = 40 + level * 85; return n; };
  const root = walk(spec, 0, null); let c = 65;
  [...nodes].sort((a, b) => a.level - b.level || a.x - b.x).forEach(n => { n.name = n.kids.length ? String.fromCharCode(c++) : String(n.value); }); return { root, nodes };
}
function solve(spec, prune) {
  const T = layout(spec), frames = [], val = new Map(), seen = new Set(), cut = new Set(), win = new Map();
  const snap = (cur, note, ab) => frames.push({ T, cur, note, ab, val: new Map(val), seen: new Set(seen), cut: new Set(cut), win: new Map(win) });
  const inf = v => v === Infinity ? '∞' : v === -Infinity ? '−∞' : v, drop = n => { cut.add(n); n.kids.forEach(drop); };
  snap(T.root, prune ? 'Start at A with α = −∞ and β = ∞. Look at the leaves from left to right.' : 'Leaf values are the results for MAX. Work from the bottom up.', prune && [-Infinity, Infinity]);
  const walk = (n, a, b) => {
    if (!n.kids.length) { seen.add(n); val.set(n, n.value); return n.value; }
    const max = n.level % 2 === 0; let v = max ? -Infinity : Infinity;
    for (let k = 0; k < n.kids.length; k++) {
      const c = n.kids[k], r = walk(c, a, b); if (max ? r > v : r < v) { v = r; win.set(n, c); } val.set(n, v);
      if (max) a = Math.max(a, v); else b = Math.min(b, v);
      if (!prune) continue;
      const rest = n.kids.slice(k + 1), what = `${n.name} (${max ? 'MAX' : 'MIN'}) gets ${r} from ${c.kids.length ? c.name : 'a leaf'}`, bound = rest.length ? `, so its value is ${max ? 'at least' : 'at most'} ${v}` : `. Its value is ${v}`;
      if (a >= b && rest.length) { rest.forEach(drop); snap(n, `${what}${bound}. Now α = ${inf(a)} and β = ${inf(b)}, so α ≥ β. The rest of ${n.name} cannot change the result: prune it.`, [a, b]); break; }
      snap(n, `${what}${bound}. Now α = ${inf(a)} and β = ${inf(b)}.`, [a, b]);
    }
    if (!prune) snap(n, `${n.name} is a ${max ? 'MAX' : 'MIN'} node, so it takes the ${max ? 'largest' : 'smallest'} of ${n.kids.map(c => val.get(c)).join(', ')}. Its value is ${v}.`);
    return v;
  };
  const value = walk(T.root, -Infinity, Infinity), best = win.get(T.root);
  if (prune) snap(T.root, `The result is ${value}, the same as minimax. Only ${seen.size} of ${T.nodes.filter(n => !n.kids.length).length} leaves were examined. MAX moves to ${best.name}.`, [value, Infinity]);
  else frames[frames.length - 1].note += ` MAX should move to ${best.name}.`;
  return { frames, value, best: best.name, leaves: seen.size };
}
if (typeof module !== 'undefined') module.exports = { solve, SIMPLE, DEEP };
else {
  const draw = f => {
    const levels = Math.max(...f.T.nodes.map(n => n.level));
    return svg(640, 40 + levels * 85 + 30, 'Game tree', f.T.nodes.filter(n => n.parent).map(n => line([n.parent.x, n.parent.y], [n.x, n.y], f.cut.has(n) ? 'cut' : f.win.get(n.parent) === n ? 'on' : '')).join('')
      + Array.from({ length: levels }, (_, l) => txt(8, 45 + l * 85, l % 2 ? 'MIN' : 'MAX', { anchor: 'start', cls: 'q', size: 14 })).join('')
      + f.T.nodes.map(n => { const cls = n === f.cur ? 'current' : f.cut.has(n) ? 'cut' : f.seen.has(n) || f.val.has(n) ? 'frontier' : ''; return dot(n.x, n.y, n.name.replace('-', '−'), cls, n.kids.length ? 19 : 16) + (n.kids.length && f.val.has(n) && !f.cut.has(n) ? txt(n.x + 26, n.y + 5, f.val.get(n), { anchor: 'start', cls: 'halo strong' }) : ''); }).join(''))
      + legend([['current', 'Being worked out'], ['frontier', 'Value known']].concat(f.ab ? [['cut', 'Pruned']] : []));
  };
  if (document.getElementById('minimax-viz')) stepper('minimax-viz', { modes: { 'Two moves': solve(SIMPLE).frames, 'Three moves': solve(DEEP).frames }, draw });
  if (document.getElementById('alphabeta-viz')) stepper('alphabeta-viz', { modes: { 'Two moves': solve(SIMPLE, true).frames, 'Three moves': solve(DEEP, true).frames }, draw });
}
