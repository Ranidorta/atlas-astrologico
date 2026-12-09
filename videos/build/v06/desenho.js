// Cenas do vídeo 6: os planetas
export default (h) => {
const { I, wt, ev, pop, item, placa, sub, art, CENAS, INK } = h;
const med = (k, fn, x, y, s) => item(art(k, fn), x, y, 220, s, 'transform-origin:50% 0');
const vis = (t, id, w, d = .2) => t > wt(id, w) - d;
const fim = (t, w, x = 600, y = 590) => `<div class="placa" style="left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${pop(t, w)});background:#c9a45c">✎ Fazer exercício</div>`;

// grupo de planetas: cada um surge quando é falado, com sua palavra embaixo
const grupo = (lista) => (t, c) => { const n = lista.length, xs = n === 2 ? [380, 820] : [200, 600, 1000], sc = n === 2 ? 1.35 : 1.15; let s = '';
  lista.forEach(([p, txt], i) => { const tw = wt(c.id, p) - .2; if (t > tw) s += med('p' + p, () => I.planetArt(p), xs[i], 20, sc * pop(t, tw)) + (t > tw + 1 ? sub(txt, xs[i], 470, pop(t, tw + 1)) : ''); }); return s; };

const ORB = ['mercurio', 'venus', 'terra', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'];
const COR = ['#b8b8b8', '#f2c48d', '#4f9bd6', '#d0573a', '#d9a066', '#e8d08a', '#8fd3d9', '#5f7fd6', '#a58a8a'];
function sistema(t, c) { const cx = 600, cy = 300; let s = `<svg viewBox="0 0 1200 640" width="1200" height="640" style="position:absolute;left:0;top:0"><circle cx="${cx}" cy="${cy}" r="30" fill="#ffd65a" stroke="${INK}" stroke-width="4"/>`;
  ORB.forEach((p, i) => { const r = 60 + i * 30, per = Math.pow((i + 1) / 3, 1.5), a = (t - c.start) * 2.2 / per + i; s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fff" stroke-opacity=".3"/><circle cx="${cx + r * Math.cos(a)}" cy="${cy + r * Math.sin(a) * .9}" r="${i === 2 ? 14 : 12}" fill="${COR[i]}" stroke="${INK}" stroke-width="2"/>`; });
  return s + '</svg>'; }

const DESENHO = {
  abertura: (t, c) => item(art('teatro', I.theaterArt), 600, 0, 760, pop(t, c.start + .2)) + (vis(t, 'abertura', 'atores') ? placa('planetas = os atores', 600, 560, pop(t, wt('abertura', 'atores') - .2)) : ''),
  luzes: grupo([['sol', 'quem você é'], ['lua', 'as emoções']]),
  pessoais: grupo([['mercurio', 'mente e fala'], ['venus', 'amor e beleza'], ['marte', 'ação e coragem']]),
  sociais: grupo([['jupiter', 'expansão e fé'], ['saturno', 'limites e paciência']]),
  lentos: grupo([['urano', 'mudança'], ['netuno', 'sonho'], ['plutao', 'transformação']]),
  velocidade: (t, c) => sistema(t, c) + (vis(t, 'velocidade', 'rapido') ? sub('<span style="color:#ffd98a">perto: rápidos · vida pessoal</span>', 600, 560, pop(t, wt('velocidade', 'rapido') - .2)) : '')
    + (vis(t, 'velocidade', 'devagar') ? sub('<span style="color:#9fc6e8">longe: lentos · gerações</span>', 600, 605, pop(t, wt('velocidade', 'devagar') - .2)) : ''),
  resumo: (t, c) => { let s = ''; ['sol', 'lua', 'mercurio', 'venus', 'marte', 'jupiter', 'saturno', 'urano', 'netuno', 'plutao'].forEach((p, i) => s += item(art('q' + p, () => I.planetArt(p, false)), 180 + (i % 5) * 210, i < 5 ? 0 : 200, 170, pop(t, c.start + .1 + i * .08)));
    return s + placa('cada planeta = um ator com seu papel', 600, 440, pop(t, wt('resumo', 'ator') - .2)) + (vis(t, 'resumo', 'exercicio') ? fim(t, wt('resumo', 'exercicio') - .2, 600, 550) : ''); },
};

function registrarSons() {
  CENAS.forEach(c => ev(c.start - .25, 'whoosh'));
  const P = (id, w, s = 'pop') => ev(wt(id, w) - .2, s);
  P('abertura', 'atores', 'plin');
  const G = { luzes: ['sol', 'lua'], pessoais: ['mercurio', 'venus', 'marte'], sociais: ['jupiter', 'saturno'], lentos: ['urano', 'netuno', 'plutao'] };
  for (const id in G) G[id].forEach(p => { P(id, p); ev(wt(id, p) + .8, 'clique'); });
  P('velocidade', 'rapido', 'plin'); P('velocidade', 'devagar', 'plin'); P('resumo', 'ator', 'plin'); P('resumo', 'exercicio');
}
return { DESENHO, registrarSons, flash: [] };
};
