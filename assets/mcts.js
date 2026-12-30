const ucb = (w, n, N, c = 1.4) => w / n + c * Math.sqrt(Math.log(N) / n);
if (typeof module !== 'undefined') module.exports = { ucb };
else {
  const A = [160, 140], B = [320, 140], C = [480, 140], R = [320, 40], D = [480, 230], base = { R: '6/10', A: '4/6', B: '2/3', C: '0/1' };
  const F = [
    { n: base, hot: '', note: 'Each node shows wins / visits. The root has been visited 10 times.' },
    { n: base, hot: 'C', path: ['C'], score: true, note: 'Selection: compute UCB1 for each child and follow the highest. C wins because it has hardly been tried.' },
    { n: { ...base, D: '0/0' }, hot: 'D', path: ['C', 'D'], note: 'Expansion: add one new move, D, below C.' },
    { n: { ...base, D: '0/0' }, hot: 'D', path: ['C', 'D'], roll: true, note: 'Simulation: from D, play quick random moves to the end of the game. This time we win.' },
    { n: { R: '7/11', A: '4/6', B: '2/3', C: '1/2', D: '1/1' }, hot: 'R', path: ['C', 'D'], note: 'Back-propagation: add 1 visit and 1 win to D, C and the root. Then start again from selection.' }];
  stepper('mcts-viz', { modes: { MCTS: F }, draw: f => svg(640, 320, 'Search tree with win and visit counts', [['A', A], ['B', B], ['C', C]].map(([k, p]) => line(R, p, f.path && f.path.includes(k) ? 'on' : '')).join('') + (f.n.D ? line(C, D, 'on') : '') + (f.roll ? `<path class="edge" stroke-dasharray="5 5" d="M480 255l14 14l-24 12l16 14"/>` + txt(505, 300, 'win', { anchor: 'start', cls: 'q' }) : '')
    + [['R', R], ['A', A], ['B', B], ['C', C], ['D', D]].filter(([k]) => f.n[k]).map(([k, p]) => dot(...p, f.n[k], k === f.hot ? 'current' : 'frontier', 25) + txt(p[0] + 34, p[1] + 5, k === 'R' ? 'Root' : k, { anchor: 'start', cls: 'halo' }) + (f.score && k !== 'R' ? txt(p[0], p[1] + 46, 'UCB1 ' + ucb(...f.n[k].split('/').map(Number), 10).toFixed(2), { cls: 'q', size: 14 }) : '')).join('')) });
}
