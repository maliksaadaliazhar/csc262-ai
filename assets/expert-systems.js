const RULES = [['R1', ['engine silent', 'lights dim'], 'battery weak'], ['R2', ['battery weak'], 'charge battery'], ['R3', ['engine turns', 'gauge empty'], 'no fuel'], ['R4', ['no fuel'], 'add fuel']], GIVEN = ['engine silent', 'lights dim'];
function forwardChain() {
  const wm = [...GIVEN], fired = [], F = [{ wm: [...wm], fired: [], note: 'Working memory holds what the user reported.' }];
  for (let r; r = RULES.find(([n, p, c]) => !fired.includes(n) && p.every(x => wm.includes(x)));) { wm.push(r[2]); fired.push(r[0]); F.push({ wm: [...wm], fired: [...fired], hot: r[0], note: `${r[0]} matches, because ${r[1].join(' and ')} ${r[1].length > 1 ? 'are' : 'is'} in working memory. Fire it and add "${r[2]}".` }); }
  F.push({ wm, fired, note: 'No other rule matches, so stop. The advice is: charge battery.' }); return F;
}
function backwardChain(goal) {
  const wm = [...GIVEN], fired = [], F = [{ wm: [...wm], fired: [], note: `Goal: prove "${goal}".` }], snap = (hot, note) => F.push({ wm: [...wm], fired: [...fired], hot, note });
  const prove = g => { if (GIVEN.includes(g)) { snap(null, `"${g}" was reported by the user, so it is true.`); return true; } const r = RULES.find(x => x[2] === g); if (!r) return false; snap(r[0], `${r[0]} concludes "${g}". New ${r[1].length > 1 ? 'goals' : 'goal'}: ${r[1].join(', ')}.`); if (!r[1].every(prove)) return false; wm.push(g); fired.push(r[0]); snap(r[0], `All conditions of ${r[0]} hold, so "${g}" is proved.`); return true; };
  F.ok = prove(goal); return F;
}
if (typeof module !== 'undefined') module.exports = { forwardChain, backwardChain };
else stepper('rules-viz', { modes: { 'Forward chaining': forwardChain(), 'Backward chaining': backwardChain('charge battery') }, draw: f => `<div class="split"><table><thead><tr><th>Rule</th><th>If</th><th>Then</th></tr></thead><tbody>${RULES.map(([n, p, c]) => `<tr class="${n === f.hot ? 'hot' : ''}"><td>${n}</td><td>${p.join(' and ')}</td><td>${c}</td></tr>`).join('')}</tbody></table><div><p><strong>Working memory</strong></p><p>${f.wm.join('<br>')}</p></div></div>` });
