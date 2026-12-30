// Runs in <head> so the saved theme applies before the page is drawn.
try { const t = localStorage.getItem('csc262-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
