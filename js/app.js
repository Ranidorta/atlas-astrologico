// =====================================================================
// ATLAS ASTROLÓGICO — inicialização e roteamento (hash)
// =====================================================================
import * as store from './core/store.js';
import * as V from './views/pages.js';
import { toast } from './core/util.js';

const routes = [
  [/^#?\/?$/, () => V.home(), 'home'],
  [/^#\/modulos$/, () => V.modules(), 'modulos'],
  [/^#\/m\/(m\d+)$/, (m) => V.moduleView(m), 'modulos'],
  [/^#\/a\/(m\d+)\/(l\d+)$/, (m, l) => V.lesson(m, l), 'modulos'],
  [/^#\/quiz\/(m\d+)\/(l\d+)$/, (m, l) => V.lessonQuiz(m, l), 'modulos'],
  [/^#\/prova\/(m\d+)$/, (m) => V.exam(m), 'modulos'],
  [/^#\/treino\/(m\d+)$/, (m) => V.moduleDrill(m), 'modulos'],
  [/^#\/imprimir\/(m\d+)$/, (m) => V.printModule(m), 'modulos'],
  [/^#\/pratica$/, () => V.practice(), 'aprendizado'],
  [/^#\/revisao$/, () => V.review(), 'aprendizado'],
  [/^#\/cartoes(?:\/(\w+))?$/, (d) => V.cards(d), 'home'],
  [/^#\/videos$/, () => V.videos(), 'home'],
  [/^#\/laboratorios$/, () => V.labs(), 'laboratorios'],
  [/^#\/lab\/(\w+)$/, (k) => V.labView(k), 'laboratorios'],
  [/^#\/glossario(?:\/(.*))?$/, (q) => V.glossary(q ? decodeURIComponent(q) : ''), 'glossario'],
  [/^#\/biblioteca$/, () => V.library(), 'biblioteca'],
  [/^#\/aprendizado$/, () => V.learning(), 'aprendizado'],
  [/^#\/instalar$/, () => V.install(), 'home'],
];

function route() {
  const h = location.hash || '#/';
  if (/^#s\d+$/.test(h)) return; // âncoras internas de aula
  for (const [re, fn, nav] of routes) {
    const m = h.match(re);
    if (m) {
      document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === nav));
      try { fn(...m.slice(1)); } catch (e) { console.error(e); document.getElementById('app').innerHTML = `<h1>Erro ao abrir a página</h1><p>${e.message}</p><a class="btn" href="#/">Início</a>`; }
      window.scrollTo(0, 0); stats(); return;
    }
  }
  V.notFound();
}

function stats() {
  const s = store.get();
  document.getElementById('topstats').innerHTML = `<span title="Dias seguidos">🔥 ${store.currentStreak()}</span><span title="Experiência">✦ ${s.xp} XP</span><span class="hide-sm" title="Revisões pendentes">↻ ${store.dueReviews().length}</span>`;
}

function theme() {
  const root = document.documentElement;
  document.getElementById('btn-theme').onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('atlas-theme', root.dataset.theme); } catch (e) {}
    document.querySelector('meta[name=theme-color]').content = root.dataset.theme === 'dark' ? '#07101f' : '#0f1c33';
  };
  // Tamanho da letra: normal → grande → muito grande
  const sizes = ['', 'g', 'gg'], names = { '': 'Letra normal', g: 'Letra grande', gg: 'Letra muito grande' };
  const fb = document.getElementById('btn-font');
  if (fb) fb.onclick = () => {
    const cur = root.dataset.font || ''; const next = sizes[(sizes.indexOf(cur) + 1) % sizes.length];
    if (next) root.dataset.font = next; else delete root.dataset.font;
    try { localStorage.setItem('atlas-font', next); } catch (e) {}
    toast(names[next]);
  };
}

async function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.register('sw.js');
    reg.addEventListener('updatefound', () => {
      const w = reg.installing; w?.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) toast('Nova versão do Atlas disponível — feche e reabra o app para atualizar.');
      });
    });
  } catch (e) { console.warn('Service worker não registrado', e); }
}

(async function init() {
  await store.load();
  theme();
  document.getElementById('btn-back').onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/'));
  document.addEventListener('atlas:stats', stats);
  window.addEventListener('hashchange', route);
  route();
  registerSW();
})();
