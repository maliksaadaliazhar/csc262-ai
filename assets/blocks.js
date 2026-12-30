const move = (b, x, y) => ({ name: `Move(${b}, ${x}, ${y})`, pre: [`On(${b}, ${x})`, `Clear(${b})`].concat(y === 'Table' ? [] : [`Clear(${y})`]), add: [`On(${b}, ${y})`].concat(x === 'Table' ? [] : [`Clear(${x})`]), del: [`On(${b}, ${x})`].concat(y === 'Table' ? [] : [`Clear(${y})`]) });
const INIT = ['On(A, Table)', 'On(B, Table)', 'On(C, A)', 'Clear(B)', 'Clear(C)'], AIM = ['On(A, B)', 'On(B, C)'], PLAN = [move('C', 'A', 'Table'), move('B', 'Table', 'C'), move('A', 'Table', 'B')];
function run() {
  let s = [...INIT]; const frames = [{ s, note: 'Initial state: C is on A. The goal is On(A, B) and On(B, C).' }];
  PLAN.forEach((a, i) => { if (!a.pre.every(p => s.includes(p))) throw Error('precondition ' + a.name); s = s.filter(p => !a.del.includes(p)).concat(a.add).sort(); frames.push({ s, note: `${a.name}. Needs ${a.pre.join(', ')}. Adds ${a.add.join(', ')}. Deletes ${a.del.join(', ')}.` + (i === 2 ? ' Both goals now hold.' : '') }); }); return frames;
}
if (typeof module !== 'undefined') module.exports = { run, AIM };
else stepper('blocks-viz', { modes: { Plan: run() }, draw: f => {
  const on = Object.fromEntries(f.s.filter(p => p.startsWith('On')).map(p => p.slice(3, -1).split(', '))), base = { A: 90, B: 210, C: 330 }, pos = b => on[b] === 'Table' ? [base[b], 0] : [pos(on[b])[0], pos(on[b])[1] + 1];
  return `<div class="split">${svg(420, 220, 'Blocks on a table', line([20, 200], [400, 200]) + ['A', 'B', 'C'].map(b => { const [x, l] = pos(b); return `<rect class="node frontier" x="${x - 28}" y="${142 - l * 58}" width="56" height="56"/>` + txt(x, 176 - l * 58, b, { size: 20 }); }).join(''), 260)}<div><p><strong>State</strong></p><p>${f.s.join('<br>')}</p></div></div>`; } });
