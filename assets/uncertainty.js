const posterior = (p, tp, fp) => p * tp / (p * tp + (1 - p) * fp);
if (typeof module !== 'undefined') module.exports = { posterior };
else {
  const $ = id => document.getElementById(id), show = () => {
    const [p, tp, fp] = ['prior', 'hit', 'false'].map(k => +$(k).value); $('prior-out').textContent = p + '%'; $('hit-out').textContent = tp + '%'; $('false-out').textContent = fp + '%';
    const sick = 100 * p, yes = sick * tp / 100, no = (10000 - sick) * fp / 100, share = yes + no ? 100 * yes / (yes + no) : 0;
    $('bayes-bar').innerHTML = `<span style="width:${share}%"></span>`; $('bayes-text').textContent = `Out of 10,000 people, ${Math.round(sick).toLocaleString('en')} are ill. ${Math.round(yes).toLocaleString('en')} ill people and ${Math.round(no).toLocaleString('en')} healthy people test positive. So a positive test means illness in ${share.toFixed(1)}% of cases.`;
  };
  ['prior', 'hit', 'false'].forEach(k => $(k).oninput = show); show();
}
