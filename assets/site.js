{
const root = document.body.dataset.root || '';
const KEY = 'csc262-progress', keys = new Set(TOPICS.flatMap(t => t.subs.map(s => s.key)));
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Progress: a set of finished subtopic keys, kept in this browser only. */
let memory = null;
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.done)) return { done: new Set(d.done.filter(k => keys.has(k))), last: d.last }; } catch (e) {}
  return memory || { done: new Set(), last: null };
}
let state = load();
function save() {
  memory = state;
  try { localStorage.setItem(KEY, JSON.stringify({ done: [...state.done], last: state.last })); }
  catch (e) { const w = $('#storage-warning'); if (w) w.hidden = false; }
  refresh();
}
function setKeys(list, on) { state = { ...load(), last: state.last }; list.forEach(k => on ? state.done.add(k) : state.done.delete(k)); save(); }
const countDone = t => t.subs.filter(s => state.done.has(s.key)).length;
addEventListener('storage', e => { if (e.key === KEY || e.key === null) { state = load(); refresh(); } });

/* Any checkbox with data-keys stands for one or more subtopics. */
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.keys; if (k) setKeys(k.split(' '), e.target.checked); });
function refresh() {
  $$('input[data-keys]').forEach(b => { const ks = b.dataset.keys.split(' '), n = ks.filter(k => state.done.has(k)).length; b.checked = n === ks.length; b.indeterminate = n > 0 && n < ks.length; });
  $$('[data-count]').forEach(el => { const t = TOPICS.find(t => t.id === el.dataset.count); el.textContent = countDone(t) + ' of ' + t.subs.length; });
  $$('[data-unit-count]').forEach(el => { const u = SYLLABUS[el.dataset.unitCount - 1]; el.textContent = u.topics.filter(t => countDone(t) === t.subs.length).length + ' of ' + u.topics.length + ' topics done'; });
  $$('[data-toc]').forEach(el => el.classList.toggle('done', state.done.has(el.dataset.toc)));
  const bar = $('#bar'); if (!bar) return;
  const pct = Math.round(100 * state.done.size / keys.size);
  bar.style.width = pct + '%'; $('#meter').setAttribute('aria-valuenow', pct); $('#pct').textContent = pct + '%';
  $('#tally').textContent = TOPICS.filter(t => countDone(t) === t.subs.length).length + ' of ' + TOPICS.length + ' topics, ' + state.done.size + ' of ' + keys.size + ' subtopics';
  const open = t => t && t.ready && countDone(t) < t.subs.length;
  const last = TOPICS.find(t => t.id === state.last), next = open(last) ? last : TOPICS.find(open), a = $('#continue');
  a.hidden = !next; if (next) { a.href = 'topics/' + next.id + '.html'; a.textContent = (state.done.size || state.last ? 'Continue: ' : 'Start: ') + next.title; }
}

/* Header with theme switch, on every page. */
const head = document.createElement('header'); head.className = 'top';
head.innerHTML = `<a href="${root}index.html" class="brand">Artificial Intelligence <span>CSC262</span></a><nav>${root ? `<a href="${root}index.html">All topics</a>` : ''}<button type="button" id="theme">Dark</button></nav>`;
document.body.prepend(head);
const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
const themeLabel = () => { $('#theme').textContent = isDark() ? 'Light' : 'Dark'; $('#theme').setAttribute('aria-label', 'Switch to ' + (isDark() ? 'light' : 'dark') + ' theme'); };
$('#theme').onclick = () => { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('csc262-theme', t); } catch (e) {} themeLabel(); };
themeLabel();

/* Home page */
if ($('#units')) {
  $('#units').innerHTML = SYLLABUS.map(u => `<section class="unit"><div class="unit-head"><p>Unit ${u.n}</p><h2>${u.name}</h2><p data-unit-count="${u.n}"></p></div><ul>${u.topics.map(t => `
    <li class="topic"><input type="checkbox" id="t-${t.id}" data-keys="${t.subs.map(s => s.key).join(' ')}" aria-label="Mark ${t.title} as done">
    <div><h3>${t.ready ? `<a href="topics/${t.id}.html">${t.title}</a>` : t.title}</h3><p>${t.summary}${t.ready ? '' : ' <em>Page coming soon.</em>'}</p>
    <details><summary><span data-count="${t.id}"></span> subtopics</summary>${t.subs.map(s => `<label><input type="checkbox" data-keys="${s.key}"> ${s.label}</label>`).join('')}</details></div></li>`).join('')}</ul></section>`).join('');
  $('#export').onclick = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ course: 'CSC262', done: [...state.done], last: state.last })], { type: 'application/json' }));
    a.download = 'csc262-progress.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); $('#msg').textContent = 'Progress file saved.';
  };
  $('#import').onclick = () => $('#file').click();
  $('#file').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const d = JSON.parse(await f.text()); if (!Array.isArray(d.done)) throw 0; const add = d.done.filter(k => keys.has(k)); setKeys(add, true); $('#msg').textContent = 'Finished subtopics added from the file: ' + add.length + '.'; }
    catch (x) { $('#msg').textContent = 'That is not a progress file from this site.'; }
    e.target.value = '';
  };
  $('#reset').onclick = () => { if (confirm('Clear all your ticks on this device?')) { state = { done: new Set(), last: null }; save(); $('#msg').textContent = 'All ticks cleared.'; } };
}

/* Topic page: contents list, tick boxes, previous and next */
const topic = TOPICS.find(t => t.id === document.body.dataset.topic);
if ($('.page')) {
  const main = $('main'), id = topic && topic.id;
  if (topic) $('h1').insertAdjacentHTML('beforebegin', `<p class="crumb">Unit ${topic.unit}: ${SYLLABUS[topic.unit - 1].name}</p>`);
  if (topic) topic.subs.forEach(s => $('#' + s.id).insertAdjacentHTML('beforeend', `<label class="mark"><input type="checkbox" data-keys="${s.key}"> I have finished: ${s.label}</label>`));
  const toc = document.createElement('aside');
  toc.innerHTML = `<p>On this page</p><ol>${$$('main > section').map(s => `<li><a href="#${s.id}"${keys.has(id + '/' + s.id) ? ` data-toc="${id}/${s.id}"` : ''}>${$('h2', s).textContent}</a></li>`).join('')}</ol>${topic ? `<p class="ref">Read more: ${topic.ref}</p>` : ''}`;
  main.before(toc);
  const ready = TOPICS.filter(t => t.ready), i = topic ? ready.indexOf(topic) : ready.length, revision = { id: '../revision', title: 'Revision' }, link = (t, w) => t ? `<a href="${root}topics/${t.id}.html"><span>${w}</span>${t.title}</a>` : '<span></span>';
  main.insertAdjacentHTML('beforeend', `<nav class="pager" aria-label="Topics">${link(ready[i - 1], 'Previous')}${link(ready[i + 1] || (topic && revision), 'Next')}</nav>`);
  if (topic) { state.last = id; save(); }
}

/* Formulas: .m is inline, .dm is on its own line. */
if (window.katex) $$('.m, .dm').forEach(el => katex.render(el.textContent, el, { displayMode: el.classList.contains('dm'), throwOnError: false }));
let shut = [];
addEventListener('beforeprint', () => { shut = $$('main details:not([open])'); shut.forEach(d => d.open = true); });
addEventListener('afterprint', () => shut.forEach(d => d.open = false));
refresh();
}
