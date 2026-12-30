// Shared step-through control. modes: { button label: [frames] }; every frame has a note.
// draw(frame) returns the HTML for the picture.
function stepper(id, { modes, draw }) {
  const el = document.getElementById(id), names = Object.keys(modes); let mode = names[0], i = 0;
  el.classList.add('viz');
  el.innerHTML = `<div class="controls">${names.length > 1 ? names.map((n, k) => `<button type="button" data-mode="${k}">${n}</button>`).join('') : ''}<span class="gap"></span><button type="button" data-go="start">Restart</button><button type="button" data-go="back">Back</button><button type="button" data-go="next">Next step</button></div><div class="stage"></div><p class="status" aria-live="polite"><strong></strong><br><span></span></p>`;
  const go = k => el.querySelector(`[data-go=${k}]`);
  const show = () => {
    const F = modes[mode], f = F[i];
    el.querySelector('.stage').innerHTML = draw(f);
    el.querySelector('.status strong').textContent = `Step ${i} of ${F.length - 1}`; el.querySelector('.status span').textContent = f.note;
    go('start').disabled = go('back').disabled = !i; go('next').disabled = i === F.length - 1;
    el.querySelectorAll('[data-mode]').forEach((b, k) => b.setAttribute('aria-pressed', names[k] === mode));
  };
  go('start').onclick = () => { i = 0; show(); }; go('back').onclick = () => { i--; show(); }; go('next').onclick = () => { i++; show(); };
  el.querySelectorAll('[data-mode]').forEach((b, k) => b.onclick = () => { mode = names[k]; i = 0; show(); });
  show();
}
const svg = (w, h, label, inner, min) => `<div class="scroll" tabindex="0" role="group" aria-label="Diagram"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"${min ? ` style="min-width:${min}px;max-width:${w * 1.3}px"` : ''}>${inner}</svg></div>`;
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 15}" text-anchor="${o.anchor || 'middle'}" class="${o.cls || ''}">${s}</text>`;
const line = (a, b, cls = '') => `<line class="edge ${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
const dot = (x, y, s, cls = '', r = 19) => `<circle class="node ${cls}" cx="${x}" cy="${y}" r="${r}"/>` + txt(x, y + 5, s, { cls: /current|expanded/.test(cls) ? 'inv' : '' });
const legend = items => `<ul class="key">${items.map(([c, t]) => `<li><svg viewBox="0 0 16 16"><circle class="node ${c}" cx="8" cy="8" r="6"/></svg>${t}</li>`).join('')}</ul>`;
function random(seed) { return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
if (typeof module !== 'undefined') module.exports = { random };
