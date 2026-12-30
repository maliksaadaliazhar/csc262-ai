const START = { w: [.15, .20, .25, .30, .40, .45, .50, .55], b: [.35, .60], i: [.05, .10], t: [.01, .99], rate: .5 };
const sigmoid = x => 1 / (1 + Math.exp(-x));
function forward(w) {
  const { b, i, t } = START, netH = [w[0] * i[0] + w[1] * i[1] + b[0], w[2] * i[0] + w[3] * i[1] + b[0]], h = netH.map(sigmoid);
  const netO = [w[4] * h[0] + w[5] * h[1] + b[1], w[6] * h[0] + w[7] * h[1] + b[1]], o = netO.map(sigmoid), e = o.map((x, k) => .5 * (t[k] - x) ** 2);
  return { netH, h, netO, o, e, E: e[0] + e[1] };
}
function train(w) {
  const { i, t, rate } = START, r = forward(w), dO = r.o.map((o, k) => (o - t[k]) * o * (1 - o));
  const dH = [0, 1].map(k => (dO[0] * w[4 + k] + dO[1] * w[6 + k]) * r.h[k] * (1 - r.h[k]));
  const grad = [dH[0] * i[0], dH[0] * i[1], dH[1] * i[0], dH[1] * i[1], dO[0] * r.h[0], dO[0] * r.h[1], dO[1] * r.h[0], dO[1] * r.h[1]];
  return { ...r, dO, dH, grad, next: w.map((x, k) => x - rate * grad[k]) };
}
if (typeof module !== 'undefined') module.exports = { START, forward, train };
if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id), f = (x, d = 4) => x.toFixed(d).replace('-', '\u2212');
  const P = { i1: [70, 80], i2: [70, 230], h1: [320, 80], h2: [320, 230], o1: [570, 80], o2: [570, 230] };
  const E = [['i1', 'h1'], ['i2', 'h1'], ['i1', 'h2'], ['i2', 'h2'], ['h1', 'o1'], ['h2', 'o1'], ['h1', 'o2'], ['h2', 'o2']];
  const NOTES = ['The network at the start of this pass. Each line carries a weight.', 'Forward pass, hidden layer: weight the inputs, add the bias 0.35, then apply the sigmoid.', 'Forward pass, output layer: weight the hidden outputs, add the bias 0.60, then apply the sigmoid.', 'Compare with the targets. Each output has its own error, and the total is their sum.', 'Backward pass, output layer: find the delta of each output neuron from its error.', 'Backward pass, hidden layer: each hidden delta collects blame from both outputs through the old weights.', 'Update all eight weights together: new weight = old weight \u2212 0.5 \u00d7 gradient.'];
  let w = START.w, s = 0, passes = 0;
  const draw = () => {
    const r = train(w), last = s === 6, shown = last ? r.next : w;
    const on = k => (s === 1 && k < 4) || ([2, 4].includes(s) && k > 3) || (s === 5) || last;
    const val = { i1: ['input 0.05'], i2: ['input 0.10'], h1: [], h2: [], o1: ['target 0.01'], o2: ['target 0.99'] };
    [0, 1].forEach(k => {
      if (s >= 1) val['h' + (k + 1)].push('out ' + f(r.h[k])); if (s >= 5) val['h' + (k + 1)].push('delta ' + f(r.dH[k], 5));
      if (s >= 2) val['o' + (k + 1)].push('out ' + f(r.o[k])); if (s === 3) val['o' + (k + 1)].push('error ' + f(r.e[k])); if (s >= 4) val['o' + (k + 1)].push('delta ' + f(r.dO[k], 5));
    });
    const hot = n => (s === 1 && n[0] === 'h') || ([2, 3, 4].includes(s) && n[0] === 'o') || (s === 5 && n[0] === 'h');
    $('net').innerHTML = E.map(([a, b], k) => `<line class="edge${on(k) ? ' on' : ''}" style="stroke-width:${on(k) ? 2.5 : 2}" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`).join('')
      + E.map(([a, b], k) => { const q = P[a][1] === P[b][1] ? .5 : .27; return `<text class="halo" font-size="14" text-anchor="middle" x="${P[a][0] + (P[b][0] - P[a][0]) * q}" y="${P[a][1] + (P[b][1] - P[a][1]) * q + (q === .5 ? (P[a][1] === 80 ? -8 : 20) : 5)}"><tspan class="q">w${k + 1}</tspan> ${f(shown[k])}</text>`; }).join('')
      + Object.entries(P).map(([n, [x, y]]) => `<circle class="node${hot(n) ? ' frontier' : ''}" cx="${x}" cy="${y}" r="25"/><text font-size="16" text-anchor="middle" x="${x}" y="${y + 5}">${n}</text>` + val[n].map((v, k) => `<text class="halo" font-size="14" text-anchor="middle" x="${x}" y="${y === 80 ? y - 34 - (val[n].length - 1 - k) * 17 : y + 45 + k * 17}">${v}</text>`).join('')).join('');
    $('stage').textContent = `Step ${s} of 6` + (passes ? `, after ${passes.toLocaleString('en')} earlier ${passes === 1 ? 'pass' : 'passes'}` : ''); $('what').textContent = NOTES[s] + (s === 3 ? ` Total error: ${f(r.E, 6)}.` : last ? ` The error falls from ${r.E.toPrecision(6)} to ${forward(r.next).E.toPrecision(6)}.` : '');
    $('back').disabled = !s; $('forward-step').disabled = last;
    const now = forward(w); $('passes').textContent = passes.toLocaleString('en'); $('now-o1').textContent = f(now.o[0]); $('now-o2').textContent = f(now.o[1]); $('now-e').textContent = now.E.toPrecision(4);
  };
  $('forward-step').onclick = () => { s++; draw(); }; $('back').onclick = () => { s--; draw(); };
  $('reset-net').onclick = () => { w = START.w; s = passes = 0; draw(); };
  document.querySelectorAll('[data-train]').forEach(b => b.onclick = () => { for (let k = 0; k < +b.dataset.train; k++) w = train(w).next; passes += +b.dataset.train; s = 0; draw(); });
  draw();
  const plot = (id, fn) => { let d = ''; for (let x = -5; x <= 5.01; x += .1) d += (d ? 'L' : 'M') + (110 + x * 18).toFixed(1) + ' ' + (100 - Math.min(1.1, Math.max(-1.1, fn(x))) * 40).toFixed(1); $(id).innerHTML = `<path class="edge" style="stroke-width:1" d="M20 100H200M110 50V145"/><path class="edge on" style="stroke-width:2.5" d="${d}"/>`; };
  plot('p-sig', sigmoid); plot('p-tanh', Math.tanh); plot('p-relu', x => Math.max(0, x) / 4.6);
}
