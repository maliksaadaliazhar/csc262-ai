const bump = (x, m, s, h) => h * Math.exp(-(((x - m) / s) ** 2));
const height = x => 5 + bump(x, 18, 9, 38) + bump(x, 50, 10, 58) + bump(x, 82, 9, 88);
function climb(start) {
  let x = start; const frames = [{ x, trail: [x], note: `Start at x = ${x}, height ${height(x).toFixed(0)}.` }], trail = [x];
  for (;;) { const n = [x - 2, x + 2].filter(v => v >= 0 && v <= 100).sort((a, b) => height(b) - height(a))[0]; if (height(n) <= height(x)) break; x = n; trail.push(x); frames.push({ x, trail: [...trail], note: `The better neighbour is x = ${x}, height ${height(x).toFixed(0)}. Move there.` }); }
  frames.push({ x, trail, note: `Both neighbours are lower, so stop at height ${height(x).toFixed(0)}. ` + (height(x) > 85 ? 'This is the highest peak.' : 'This is only a local maximum: a higher peak exists.') }); return frames;
}
function anneal(start, seed) {
  const r = random(seed); let x = start, T = 40, trail = [x], up = 0, down = 0; const frames = [{ x, trail: [...trail], note: `Start at x = ${x} with temperature 40.` }];
  for (let k = 1; k <= 1600; k++) { const n = Math.max(0, Math.min(100, x + Math.round(r() * 24 - 12))), d = height(n) - height(x); if (d > 0) { x = n; up++; } else if (r() < Math.exp(d / T)) { x = n; if (d < 0) down++; } trail.push(x); T *= .9965; if (k % 160 === 0) frames.push({ x, trail: trail.slice(-40), note: `After ${k} tries, temperature ${T.toFixed(1)}: x = ${x}, height ${height(x).toFixed(0)}. In the last 160 tries, ${down} downhill moves were accepted.` }), up = down = 0; }
  frames[frames.length - 1].note += height(x) > 85 ? ' It has settled on the highest peak.' : ''; return frames;
}
if (typeof module !== 'undefined') { module.exports = { climb, anneal, height }; var random = require('./steps.js').random; }
else {
  const X = x => 20 + x * 6, Y = h => 230 - h * 2; let d = ''; for (let x = 0; x <= 100; x++) d += (x ? 'L' : 'M') + X(x) + ' ' + Y(height(x)).toFixed(1);
  stepper('local-viz', { modes: { 'Climb from 8': climb(8), 'Climb from 40': climb(40), 'Climb from 68': climb(68), 'Annealing from 8': anneal(8, 2) }, draw: f => svg(640, 260, 'Landscape with three peaks', `<path class="edge" d="${d}"/>` + line([20, 230], [620, 230]) + f.trail.map(x => `<circle class="trail" cx="${X(x)}" cy="${Y(height(x))}" r="4"/>`).join('') + dot(X(f.x), Y(height(f.x)), '', 'current', 9) + txt(128, 250, 'low peak', { cls: 'q', size: 14 }) + txt(320, 250, 'middle peak', { cls: 'q', size: 14 }) + txt(512, 250, 'highest peak', { cls: 'q', size: 14 })) });
}
