// Cenas do vídeo 3: o círculo de 360° e os signos opostos (gangorra)
import { pt } from '../../../js/diagrams/svg.js';
export default (h) => {
const { I, zodiacWheel, wt, ev, pop, ease, clamp, item, placa, sub, art, CENAS, INK } = h;
const W = 540, Y = 0;
const ov = (inner, x = 600, y = Y, w = W) => `<svg viewBox="0 0 400 400" width="${w}" height="${w}" style="position:absolute;left:${x - w / 2}px;top:${y}px;overflow:visible">${inner}</svg>`;
const roda = (o = {}, x = 600, y = Y, w = W, s = 1, extra = '') => item(zodiacWheel({ ticks: false, ...o }), x, y, w, s, extra);
const med = (k, fn, x, y, sc) => item(art(k, fn), x, y, 220, sc * 1.1, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const SG = ['aries', 'touro', 'gemeos', 'cancer', 'leao', 'virgem', 'libra', 'escorpiao', 'sagitario', 'capricornio', 'aquario', 'peixes'];
const PAIR_COR = ['#e76f51', '#7bb661', '#e9c46a', '#5fa8d3', '#c77dff', '#f4a261'];
const linha = (i, cor, lw = 5) => { const [x1, y1] = pt(i * 30 + 15, 150), [x2, y2] = pt(i * 30 + 195, 150); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${cor}" stroke-width="${lw}" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="9" fill="${cor}"/><circle cx="${x2}" cy="${y2}" r="9" fill="${cor}"/>`; };
const centro = (txt, sz = 46, cor = '#ffd98a') => `<text x="200" y="200" text-anchor="middle" dominant-baseline="central" font-family="Segoe UI" font-weight="800" font-size="${sz}" fill="${cor}">${txt}</text>`;

const DESENHO = {
  abertura: (t, c) => roda({}, 600, Y, W, pop(t, c.start + .1), `transform:scale(${pop(t, c.start + .1)}) rotate(${(t - c.start) * 8}deg)`)
    + (vis(t, 'abertura', 'pizza') ? placa('🍕 12 fatias iguais', 600, 590, pop(t, wt('abertura', 'pizza') - .2)) : ''),
  circulo: (t, c) => { const p = ease(clamp((t - c.start - .3) / 2.5)); const L = 2 * Math.PI * 190;
    const div = vis(t, 'circulo', 'doze');
    let raios = ''; if (div) { const q = clamp((t - wt('circulo', 'doze')) / 1.5); for (let i = 0; i < 12 * q; i++) { const [x, y] = pt(i * 30, 190); raios += `<line x1="200" y1="200" x2="${x}" y2="${y}" stroke="#ffd98a" stroke-width="2.5"/>`; } }
    return roda({ degreeLabels: div }) + ov(`<circle cx="200" cy="200" r="190" fill="none" stroke="#ffd98a" stroke-width="6" stroke-dasharray="${L * p} ${L}"/>${raios}${centro(vis(t, 'circulo', 'trinta') ? '' : '360°', 64)}`)
      + (vis(t, 'circulo', 'trinta') ? placa('360° ÷ 12 = 30°', 600, 590, pop(t, wt('circulo', 'trinta') - .2)) : ''); },
  fatias: (t, c) => { const ws = ['aries', 'touro', 'gemeos']; let hl = ws.filter(w => vis(t, 'fatias', w, .1));
    if (vis(t, 'fatias', 'peixes', .1)) hl = SG;
    const n = hl.length; const lab = n === 12 ? 'Peixes fecha a volta: 330° → 360°' : n ? ['Áries: 0°', 'Touro: 30°', 'Gêmeos: 60°'][n - 1] : 'cada fatia é um signo';
    return roda({ degreeLabels: true, highlight: hl.length ? hl : undefined }) + placa(lab, 600, 590, pop(t, n ? wt('fatias', n === 12 ? 'peixes' : ws[n - 1]) - .1 : c.start + .2)); },
  grau: (t, c) => { const tt = wt('grau', 'sol'); const [x, y] = pt(45, 112);
    return roda({ highlight: ['touro'], degreeLabels: true }) + (t > tt - .2 ? ov(`<line x1="200" y1="200" x2="${pt(45, 150)[0]}" y2="${pt(45, 150)[1]}" stroke="#ffd65a" stroke-width="3" stroke-dasharray="6 5"/><circle cx="${x}" cy="${y}" r="${16 * pop(t, tt - .2)}" fill="#ffd65a" stroke="${INK}" stroke-width="3"/><text x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="central" font-size="18">☉</text>`) : '')
      + (vis(t, 'grau', 'meio') ? placa('☉ 15° de Touro = meio da fatia', 600, 590, pop(t, wt('grau', 'meio') - .2)) : ''); },
  gangorra: (t, c) => { const on = vis(t, 'gangorra', 'oposto'); const ang = vis(t, 'gangorra', 'gangorra') ? Math.sin((t - wt('gangorra', 'gangorra')) * 2.2) * 12 * Math.exp(-(t - wt('gangorra', 'gangorra')) * .25) : 0;
    return roda({ highlight: on ? ['aries', 'libra'] : undefined }) + (on ? ov(`<g transform="rotate(${ang} 200 200)">${linha(0, '#ffd98a', 7)}</g><polygon points="200,200 184,232 216,232" fill="#ffd98a"/>`) : '')
      + (vis(t, 'gangorra', 'cento') ? placa('do outro lado: 180°', 600, 590, pop(t, wt('gangorra', 'cento') - .2)) : ''); },
  pares: (t, c) => { const k = ['aries', 'touro', 'gemeos'].filter(w => vis(t, 'pares', w, .1)).length + (vis(t, 'pares', 'outros', .1) ? 3 : 0);
    let l = ''; for (let i = 0; i < k; i++) l += linha(i, PAIR_COR[i]);
    const hl = []; for (let i = 0; i < k; i++) hl.push(SG[i], SG[i + 6]);
    const nomes = ['♈ Áries ↔ Libra ♎', '♉ Touro ↔ Escorpião ♏', '♊ Gêmeos ↔ Sagitário ♐', '6 pares de opostos'];
    return roda({ highlight: hl.length ? hl : undefined }) + ov(l) + (k ? placa(nomes[Math.min(k, 4) - 1], 600, 590, 1) : ''); },
  equilibrio: (t, c) => { const t1 = wt('equilibrio', 'eu'), t2 = wt('equilibrio', 'nos'); const a = t < t2 ? -10 * ease(clamp((t - t1) / .6)) : -10 + 10 * ease(clamp((t - t2) / .8));
    const prancha = `<svg viewBox="0 0 1200 640" width="1200" height="640" style="position:absolute;left:0;top:0;overflow:visible"><g transform="rotate(${a} 600 470)"><rect x="200" y="458" width="800" height="24" rx="10" fill="#c9a45c" stroke="${INK}" stroke-width="4"/></g><polygon points="600,470 550,580 650,580" fill="#8a6b3a" stroke="${INK}" stroke-width="4"/></svg>`;
    const dy = Math.sin(a * Math.PI / 180) * 330;
    return prancha + med('ar', () => I.signArt('aries'), 280, 175 - dy - 25, pop(t, c.start + .2)) + med('li', () => I.signArt('libra'), 920, 175 + dy - 25, pop(t, c.start + .5))
      + (t > t1 - .2 ? placa('EU', 280, 70 - dy, pop(t, t1 - .2)) : '') + (t > t2 - .2 ? placa('NÓS', 920, 70 + dy, pop(t, t2 - .2)) : '')
      + (vis(t, 'equilibrio', 'completam') ? sub('os opostos se completam', 600, 615, pop(t, wt('equilibrio', 'completam') - .2)) : ''); },
  resumo: (t, c) => { let l = ''; for (let i = 0; i < 6; i++) l += linha(i, PAIR_COR[i], 3);
    return roda({ degreeLabels: true }, 330, 40, 440) + ov(l, 330, 40, 440)
      + placa('360° ÷ 12 = 30° por signo', 850, 140, pop(t, c.start + .3)) + (vis(t, 'resumo', 'oposto') ? placa('cada signo tem um oposto', 850, 260, pop(t, wt('resumo', 'oposto') - .2)) : '')
      + (vis(t, 'resumo', 'exercicio') ? `<div class="placa" style="left:850px;top:400px;transform:translate(-50%,-50%) scale(${pop(t, wt('resumo', 'exercicio') - .2)});background:#c9a45c">✎ Fazer exercício</div>` : ''); },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const P = (id, w, s = 'pop', d = .2) => ev(wt(id, w) - d, s);
  P('abertura', 'pizza', 'plin'); P('circulo', 'doze'); P('circulo', 'trinta', 'plin');
  ['aries', 'touro', 'gemeos', 'peixes'].forEach(w => P('fatias', w, 'pop', .1));
  P('grau', 'sol'); P('grau', 'meio', 'plin'); P('gangorra', 'oposto'); P('gangorra', 'cento', 'plin');
  ['aries', 'touro', 'gemeos', 'outros'].forEach(w => P('pares', w, 'pop', .1));
  P('equilibrio', 'eu'); P('equilibrio', 'nos'); P('equilibrio', 'completam', 'plin');
  P('resumo', 'oposto', 'plin'); P('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
