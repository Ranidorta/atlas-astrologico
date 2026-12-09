// Cenas do vídeo 4: os 12 signos
export default (h) => {
const { I, zodiacWheel, wt, ev, pop, clamp, item, placa, sub, art, CENAS } = h;
const SG = ['aries', 'touro', 'gemeos', 'cancer', 'leao', 'virgem', 'libra', 'escorpiao', 'sagitario', 'capricornio', 'aquario', 'peixes'];
const PAL = ['coragem', 'conforto', 'curiosidade', 'cuidado', 'brilho', 'capricho', 'harmonia', 'intensidade', 'aventura', 'paciência', 'futuro', 'sonho'];
const med = (id, x, y, s) => item(art('s' + id, () => I.signArt(id)), x, y, 220, s * 1.1, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;

const grupo = (g) => (t, c) => { let s = ''; for (let i = 0; i < 3; i++) { const k = g * 3 + i, id = SG[k], x = 200 + i * 400, tw = wt(c.id, id) - .2;
  if (t > tw) s += med(id, x, 30, pop(t, tw)) + (t > tw + 1.2 ? sub(PAL[k], x, 470, pop(t, tw + 1.2)) : ''); } return s; };

const DESENHO = {
  abertura: (t, c) => item(zodiacWheel({ ticks: false }), 600, 0, 540, pop(t, c.start + .1), `transform:scale(${pop(t, c.start + .1)}) rotate(${(t - c.start) * 8}deg)`)
    + (vis(t, 'abertura', 'figura') ? placa('cada signo tem uma figura', 600, 590, pop(t, wt('abertura', 'figura') - .2)) : ''),
  g1: grupo(0), g2: grupo(1), g3: grupo(2), g4: grupo(3),
  roda: (t, c) => { const n = Math.min(12, Math.floor(clamp((t - c.start - .5) / (c.dur - 1.5)) * 12) + 1);
    return item(zodiacWheel({ ticks: false, highlight: SG.slice(0, n) }), 600, 0, 540, 1) + (vis(t, 'roda', 'ordem') ? placa('Áries → … → Peixes → de novo', 600, 590, pop(t, wt('roda', 'ordem') - .2)) : ''); },
  resumo: (t, c) => { let s = ''; SG.forEach((id, i) => { const x = 150 + (i % 6) * 180, y = i < 6 ? 0 : 210; s += item(art('m' + id, () => I.signArt(id, false)), x, y, 160, pop(t, c.start + .1 + i * .08)); });
    return s + placa('a figura conta o jeito do signo', 600, 450, pop(t, wt('resumo', 'figura') - .2))
      + (vis(t, 'resumo', 'exercicio') ? `<div class="placa" style="left:600px;top:560px;transform:translate(-50%,-50%) scale(${pop(t, wt('resumo', 'exercicio') - .2)});background:#c9a45c">✎ Exercício + ✦ Cartões</div>` : ''); },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  ev(wt('abertura', 'figura') - .2, 'plin');
  for (let g = 0; g < 4; g++) for (let i = 0; i < 3; i++) { const id = SG[g * 3 + i], tw = wt('g' + (g + 1), id) - .2; ev(tw, 'pop'); ev(tw + 1.2, 'clique'); }
  ev(wt('roda', 'ordem') - .2, 'plin'); ev(wt('resumo', 'figura') - .2, 'plin'); ev(wt('resumo', 'exercicio') - .2, 'pop');
}
return { DESENHO, registrarSons, flash: [] };
};
