const FIRST = ['01001', '11000', '01000', '10011', '00010', '10001'], val = s => parseInt(s, 2), fit = s => val(s) ** 2;
function evolve(rate, seed, gens = 12) {
  const r = random(seed); let pop = [...FIRST]; const frames = [];
  const snap = (g, extra = '') => { const s = [...pop].sort((a, b) => fit(b) - fit(a)), mean = pop.reduce((t, x) => t + fit(x), 0) / pop.length, same = new Set(pop).size; frames.push({ pop: s, note: `Generation ${g}: best x = ${val(s[0])}, average fitness ${mean.toFixed(0)}, ${same} different ${same === 1 ? 'string' : 'strings'}.${extra}` }); };
  snap(0, ' The middle bit is 0 in every string.');
  const pick = () => { const a = pop[Math.floor(r() * pop.length)], b = pop[Math.floor(r() * pop.length)]; return fit(a) >= fit(b) ? a : b; };
  for (let g = 1; g <= gens; g++) {
    const next = [[...pop].sort((a, b) => fit(b) - fit(a))[0]];
    while (next.length < pop.length) { const a = pick(), b = pick(), c = 1 + Math.floor(r() * 4); next.push([...(a.slice(0, c) + b.slice(c))].map(x => r() < rate ? (x === '1' ? '0' : '1') : x).join('')); }
    pop = next; const best = Math.max(...pop.map(val)); snap(g, g === gens ? best === 31 ? ' The best possible answer, 31, has been found.' : ' No string has a 1 in the middle, and crossover cannot create one, so 31 is out of reach.' : '');
  }
  return frames;
}
if (typeof module !== 'undefined') { module.exports = { evolve }; var random = require('./steps.js').random; }
else stepper('ga-viz', { modes: { 'No mutation': evolve(0, 4), 'With mutation': evolve(.08, 2) }, draw: f => `<table class="bars"><thead><tr><th>String</th><th>x</th><th>Fitness x²</th><th></th></tr></thead><tbody>${f.pop.map(s => `<tr><td><code>${s}</code></td><td>${val(s)}</td><td>${fit(s)}</td><td><span style="width:${fit(s) / 9.61}%"></span></td></tr>`).join('')}</tbody></table>` });
