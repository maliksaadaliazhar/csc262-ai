const NEAR = { WA: ['NT', 'SA'], NT: ['WA', 'SA', 'Q'], SA: ['WA', 'NT', 'Q', 'NSW', 'V'], Q: ['NT', 'SA', 'NSW'], NSW: ['Q', 'SA', 'V'], V: ['SA', 'NSW'], T: [] };
const COLOURS = ['red', 'green', 'blue'];
function colour(smart, order = ['WA', 'NSW', 'Q', 'NT', 'SA', 'V', 'T']) {
  const set = {}, frames = []; let backtracks = 0;
  const legal = n => COLOURS.filter(c => NEAR[n].every(m => set[m] !== c)), open = () => Object.keys(NEAR).filter(n => !set[n]);
  const snap = (cur, note) => frames.push({ cur, note, set: { ...set }, legal: Object.fromEntries(open().map(n => [n, legal(n)])) });
  const pick = () => { if (!smart) return [order.find(n => !set[n]), '']; const o = open(), deg = n => NEAR[n].filter(m => !set[m]).length, min = Math.min(...o.map(n => legal(n).length)), t = o.filter(n => legal(n).length === min).sort((a, b) => deg(b) - deg(a)); return [t[0], `${t[0]} has the fewest legal colours (${min})` + (t.length > 1 ? ` and, among the ties, the most uncoloured neighbours (${deg(t[0])})` : '') + '. ']; };
  snap(null, smart ? 'Choose the region with the fewest legal colours each time.' : `Take the regions in the fixed order ${order.join(', ')}.`);
  const go = () => {
    if (!open().length) return true; const [n, why] = pick(), opts = legal(n);
    if (!opts.length) { snap(n, `${n} has no legal colour left. Backtrack.`); return false; }
    for (const c of opts) { set[n] = c; snap(n, `${why}Give ${n} ${c}.`); if (go()) return true; delete set[n]; backtracks++; }
    snap(n, `Every colour for ${n} has failed, so go back further.`); return false;
  };
  go(); snap(null, `All seven regions are coloured and no neighbours match. The search had to undo ${backtracks || 'no'} earlier choices.`); return { frames, set, backtracks };
}
if (typeof module !== 'undefined') module.exports = { colour, NEAR };
else {
  const at = { WA: [90, 130], NT: [240, 60], SA: [270, 180], Q: [410, 70], NSW: [450, 190], V: [370, 280], T: [540, 270] };
  stepper('csp-viz', { modes: { 'Fixed order': colour(false).frames, 'Fewest options first': colour(true).frames }, draw: f => svg(640, 330, 'Constraint graph of Australia', Object.keys(NEAR).flatMap(a => NEAR[a].filter(b => a < b).map(b => line(at[a], at[b]))).join('')
    + Object.keys(at).map(n => `<circle class="node ${f.set[n] ? 'fill-' + f.set[n] : ''}${n === f.cur ? ' ring' : ''}" cx="${at[n][0]}" cy="${at[n][1]}" r="25"/>` + txt(at[n][0], at[n][1] + 5, n, { cls: f.set[n] ? 'white' : '' }) + txt(at[n][0], at[n][1] + 43, f.set[n] || (f.legal[n].join(', ') || 'none left'), { cls: 'q halo', size: 13 })).join('')) });
}
