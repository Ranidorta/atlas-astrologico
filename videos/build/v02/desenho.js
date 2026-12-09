// Cenas do vídeo 2: retrogradação
export default (h) => {
const { I, zodiacWheel, wt, ev, pop, ease, clamp, item, placa, sub, art, CENAS, INK } = h;
const med = (k, fn, x, y, sc) => item(art(k, fn), x, y, 220, sc * (k.startsWith('q') ? 1.1 : 1.4), 'transform-origin:50% 0');

const carro = (x, y, cor, rotulo, grande) => { const s = grande ? 1.25 : 1; return `<g transform="translate(${x},${y}) scale(${s})">
  <rect x="-60" y="-24" width="120" height="38" rx="12" fill="${cor}" stroke="${INK}" stroke-width="4"/><path d="M-34 -24 L-20 -48 L24 -48 L38 -24 Z" fill="#dceefa" stroke="${INK}" stroke-width="4"/>
  <circle cx="-32" cy="16" r="12" fill="#333" stroke="${INK}" stroke-width="3"/><circle cx="32" cy="16" r="12" fill="#333" stroke="${INK}" stroke-width="3"/>
  <text x="0" y="${grande ? -62 : 62}" text-anchor="middle" font-family="Segoe UI" font-weight="800" font-size="30" fill="#fff">${rotulo}</text></g>`; };

function roda(lon) { return zodiacWheel({ ticks: false, planets: [{ id: 'marte', lon }] }); }

function orbitas(t, c) {
  const p = clamp((t - c.start) / (c.dur + .4));
  const ae = (-70 + 140 * p) * Math.PI / 180, am = ae / 1.88 * 1 + 0 * p; // Terra mais rápida
  const cx = 420, cy = 320, re = 140, rm = 230, rf = 300;
  const pos = (a, r) => [cx + r * Math.cos(-a), cy + r * Math.sin(-a)];
  const proj = (a1) => { const a2 = a1 / 1.88; const [ex, ey] = pos(a1, re), [mx, my] = pos(a2, rm); const dx = mx - ex, dy = my - ey; const A = dx * dx + dy * dy, B = 2 * (dx * (ex - cx) + dy * (ey - cy)), C = (ex - cx) ** 2 + (ey - cy) ** 2 - rf * rf; const k = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); return [ex + k * dx, ey + k * dy]; };
  let trilha = ''; const N = 60; for (let i = 0; i <= N; i++) { const q = i / N * p; if (q > p) break; const a = (-70 + 140 * q) * Math.PI / 180; const [x, y] = proj(a); trilha += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `; }
  const [ex, ey] = pos(ae, re), [mx, my] = pos(ae / 1.88, rm), [px, py] = proj(ae);
  return `<svg viewBox="0 0 1000 640" width="1000" height="640" style="position:absolute;left:100px;top:-10px">
    <path d="M${cx + rf * Math.cos(1.2)} ${cy - rf * Math.sin(1.2)} A${rf} ${rf} 0 0 1 ${cx + rf * Math.cos(-1.2)} ${cy - rf * Math.sin(-1.2)}" fill="none" stroke="#e0c381" stroke-width="3" stroke-dasharray="8 8"/>
    <text x="${cx + rf + 20}" y="${cy - 250}" font-family="Segoe UI" font-size="26" fill="#e0c381">estrelas ao fundo</text>
    <circle cx="${cx}" cy="${cy}" r="${re}" fill="none" stroke="#6fa6d8" stroke-width="2" opacity=".6"/><circle cx="${cx}" cy="${cy}" r="${rm}" fill="none" stroke="#e0785e" stroke-width="2" opacity=".6"/>
    <circle cx="${cx}" cy="${cy}" r="34" fill="#ffd65a" stroke="${INK}" stroke-width="4"/>
    <line x1="${ex}" y1="${ey}" x2="${px}" y2="${py}" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 6" opacity=".8"/>
    <path d="${trilha}" fill="none" stroke="#e9c46a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${px}" cy="${py}" r="12" fill="#e0785e" stroke="#fff" stroke-width="3"/>
    <circle cx="${ex}" cy="${ey}" r="20" fill="#4f9bd6" stroke="${INK}" stroke-width="4"/><text x="${ex}" y="${ey + 50}" text-anchor="middle" font-family="Segoe UI" font-weight="800" font-size="26" fill="#9fc6e8">Terra</text>
    <circle cx="${mx}" cy="${my}" r="17" fill="#d0573a" stroke="${INK}" stroke-width="4"/><text x="${mx}" y="${my - 30}" text-anchor="middle" font-family="Segoe UI" font-weight="800" font-size="26" fill="#f0a28a">Marte</text>
  </svg>`;
}

const DESENHO = {
  abertura: (t, c) => med('pmerc', () => I.planetArt('mercurio'), 600, 10, pop(t, c.start + .2))
    + (t > wt('abertura', 'retrogrado') - .2 ? placa('℞ Retrógrado?', 600, 520, pop(t, wt('abertura', 'retrogrado') - .2)) : ''),
  direto: (t, c) => { const lon = 5 + (t - c.start) * 6.5; return item(roda(lon), 600, -20, 600, pop(t, c.start, .5)) + (t > wt('direto', 'direto') - .2 ? placa('→ movimento direto', 600, 600, pop(t, wt('direto', 'direto') - .2)) : ''); },
  recua: (t, c) => { const tp = wt('recua', 'parar'), tt = wt('recua', 'tras'); let lon = 75 + Math.min(t, tp) - c.start; lon = 75 + (Math.min(t, tp) - c.start) * 6.5; if (t > tt) lon -= (t - tt) * 6.5;
    return item(roda(lon), 600, -20, 600, 1) + (t > tp && t < tt ? placa('parou?', 600, 600, pop(t, tp)) : '') + (t > wt('recua', 'retrogradacao') - .2 ? placa('℞ retrogradação', 600, 600, pop(t, wt('recua', 'retrogradacao') - .2)) : ''); },
  carros: (t, c) => { const p = clamp((t - c.start) / (c.dur - 1)); const xc = -80 + 1250 * ease(p * 1.05), xt = 380 + 260 * p; const passou = xc > xt;
    return `<svg viewBox="0 0 1200 640" width="1200" height="640" style="position:absolute;left:0;top:0"><rect x="0" y="150" width="1200" height="330" rx="14" fill="#5d6474"/><path d="M0 315 L1200 315" stroke="#fff" stroke-width="6" stroke-dasharray="40 26"/>
      ${carro(xt, 255, '#d0573a', 'caminhão lento', true)}${carro(xc, 410, '#4f9bd6', 'você (rápido)')}</svg>`
      + (passou && t < wt('carros', 'frente') - .3 ? placa('parece ir para trás!', 600, 560, pop(t, wt('carros', 'passa'))) : '')
      + (t > wt('carros', 'frente') - .3 ? placa('mas segue para a frente →', 600, 560, pop(t, wt('carros', 'frente') - .3)) : ''); },
  orbitas: (t, c) => orbitas(t, c),
  ilusao: (t, c) => med('pmarte', () => I.planetArt('marte'), 600, 0, pop(t, c.start + .2))
    + placa('👁 ilusão de ótica', 600, 470, pop(t, wt('ilusao', 'ilusao') - .2)) + (t > wt('ilusao', 'verdade') - .2 ? sub('não anda para trás de verdade', 600, 540, pop(t, wt('ilusao', 'verdade') - .2)) : ''),
  quem: (t, c) => { const ts = wt('quem', 'sol'), tm = wt('quem', 'mercurio');
    return med('qsol', () => I.planetArt('sol'), 200, 40, pop(t, ts)) + med('qlua', () => I.planetArt('lua'), 600, 40, pop(t, wt('quem', 'lua')))
      + (t > wt('quem', 'nunca') - .1 ? sub('<span style="color:#6fc293">nunca ℞</span>', 400, 470, pop(t, wt('quem', 'nunca') - .1)) : '')
      + med('qmerc', () => I.planetArt('mercurio'), 1000, 40, pop(t, tm))
      + (t > wt('quem', 'tres') - .1 ? sub('3× por ano<br>~3 semanas', 1000, 470, pop(t, wt('quem', 'tres') - .1)) : ''); },
  resumo: (t, c) => item(art('carros', I.retroCarsArt), 600, 0, 900, pop(t, c.start + .2)) + placa('só PARECE andar para trás', 600, 470, pop(t, wt('resumo', 'parece') - .2))
    + (t > wt('resumo', 'exercicio') - .2 ? `<div class="placa" style="left:600px;top:580px;transform:translate(-50%,-50%) scale(${pop(t, wt('resumo', 'exercicio') - .2)});background:#c9a45c">✎ Fazer exercício</div>` : ''),
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  ev(wt('abertura', 'retrogrado') - .2, 'pop'); ev(wt('direto', 'direto') - .2, 'plin');
  ev(wt('recua', 'parar'), 'pop'); ev(wt('recua', 'retrogradacao') - .2, 'plin');
  ev(wt('carros', 'passa'), 'pop'); ev(wt('carros', 'frente') - .3, 'plin');
  ev(wt('ilusao', 'ilusao') - .2, 'plin');
  ['sol', 'lua', 'mercurio'].forEach(w => ev(wt('quem', w), 'pop')); ev(wt('quem', 'nunca') - .1, 'plin'); ev(wt('quem', 'tres') - .1, 'plin');
  ev(wt('resumo', 'parece') - .2, 'plin'); ev(wt('resumo', 'exercicio') - .2, 'pop');
}
return { DESENHO, registrarSons, flash: [] };
};
