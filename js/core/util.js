// Utilidades de interface
export const $ = (sel, el = document) => el.querySelector(sel);
export const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const sample = (arr, n) => shuffle(arr).slice(0, n);
export const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

let toastT;
export function toast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

/** Envolve um SVG em uma figura didática com título, legenda e explicação. */
export function figure({ title, svg, caption, legend }) {
  const leg = legend ? `<div class="legend">${legend.map(([c, l]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>` : '';
  return `<figure class="diagram"><div class="fig-title">${title}</div>${svg}${leg}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

export function table(head, rows, cls = '') {
  return `<div class="table-wrap"><table class="${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

export function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const colors = ['#c9a45c', '#e0c381', '#1d3156', '#b5523b', '#2f5f8a', '#6b7a3a'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = colors[i % colors.length];
    c.style.animationDuration = 1.6 + Math.random() * 1.8 + 's'; c.style.animationDelay = Math.random() * .4 + 's';
    box.appendChild(c);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 4000);
}

export function download(name, text, type = 'application/json') {
  const blob = new Blob([text], { type }); const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
