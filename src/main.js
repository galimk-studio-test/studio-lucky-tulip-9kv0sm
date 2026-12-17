import './styles.css';
const clock = document.querySelector('#clock');
const panels = document.querySelectorAll('.panel');
/** @param {'loading'|'empty'|'data'|'error'} state */
function showState(state) { for (const panel of panels) panel.classList.toggle('is-visible', panel.dataset.state === state); }
showState('loading');
const format = new Intl.DateTimeFormat('en-GB', {hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
let timer;
function tick() {
  clearTimeout(timer);
  try {
    const now = new Date();
    if (!Number.isFinite(now.getTime())) { showState('empty'); return; }
    clock.textContent = format.format(now);
    clock.dateTime = now.toISOString();
    showState('data');
  } catch { showState('error'); }
  timer = setTimeout(tick, 1000 - Date.now() % 1000);
}
const scheme = matchMedia('(prefers-color-scheme: dark)');
const observer = new MutationObserver(tick);
observer.observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
scheme.addEventListener('change', tick);
document.querySelector('button').addEventListener('click', tick);
document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else tick(); });
window.addEventListener('pagehide', () => clearTimeout(timer));
window.addEventListener('pageshow', tick);
tick();
