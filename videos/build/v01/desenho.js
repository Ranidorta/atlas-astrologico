// Cenas do vídeo 1: o mapa natal é um teatro
export default (h) => {
const { I, zodiacWheel, wt, ev, pop, ease, item, placa, sub, art, CENAS, svgCal, svgRelogio, svgPino, INK } = h;
const DESENHO = {
  roda: (t, c) => { const r = (t - c.start) * 8; return item(`<div style="transform:rotate(${r}deg)">${art('roda', () => zodiacWheel({ ticks: false, planets: [{ id: 'sol', lon: 40 }, { id: 'lua', lon: 130 }, { id: 'venus', lon: 70 }, { id: 'marte', lon: 250 }, { id: 'jupiter', lon: 310 }] }))}</div>`, 600, -20, 640, pop(t, c.start, .6)); },
  foto: (t, c) => { const tf = wt('foto', 'fotografia'); const k = t < tf ? 0 : 1;
    const ceu = `<div style="width:560px;height:420px;background:#0f1c33;border-radius:8px;position:relative;overflow:hidden">${['sol', 'lua', 'venus', 'marte', 'jupiter'].map((p, i) => `<div style="position:absolute;left:${30 + i * 100}px;top:${60 + (i % 2) * 150}px;width:120px">${art('p' + p, () => I.planetArt(p, false))}</div>`).join('')}</div>`;
    return item(`<div style="background:#fbf3df;padding:24px 24px 90px;border:5px solid ${INK};border-radius:10px;box-shadow:0 14px 0 rgba(0,0,0,.35);transform:rotate(${-3 * k}deg)">${ceu}<div style="font:800 40px Georgia;color:#1a2740;text-align:center;margin-top:22px">o céu do seu nascimento</div></div>`, 600, 10, 620, pop(t, c.start, .5)); },
  dados: (t, c) => { const ts = [wt('dados', 'data'), wt('dados', 'hora'), wt('dados', 'lugar')]; const icons = [svgCal, svgRelogio(t * 2), svgPino]; const nomes = ['Data', 'Hora', 'Lugar'];
    return ts.map((t0, i) => `<div class="cartao" style="left:${90 + i * 380}px;top:120px;transform:scale(${pop(t, t0)})">${icons[i]}<div>${nomes[i]}</div></div>`).join('')
      + (t > wt('dados', 'exata') - .2 ? placa('⏱ hora exata!', 600, 540, pop(t, wt('dados', 'exata') - .2)) : ''); },
  cortinas: (t, c) => { const ab = ease((t - wt('cortinas', 'teatro') + .4) / 1.4);
    return item(`<div style="position:relative">${art('teatro', I.theaterArt)}<div style="position:absolute;left:0;top:0;width:${50 - ab * 46}%;height:76%;background:linear-gradient(90deg,#7d1f1f,#a3302f);border-right:4px solid ${INK}"></div><div style="position:absolute;right:0;top:0;width:${50 - ab * 46}%;height:76%;background:linear-gradient(270deg,#7d1f1f,#a3302f);border-left:4px solid ${INK}"></div></div>`, 600, -10, 960, pop(t, c.start, .5)); },
  ator: (t, c) => { const marcas = [['sol', wt('ator', 'sol')], ['lua', wt('ator', 'lua')], ['venus', wt('ator', 'venus')]];
    let h = marcas.map(([p, t0], i) => item(art('p' + p, () => I.planetArt(p)), 230 + i * 370, 40, 330, pop(t, t0))).join('');
    return h + placa('PLANETA = ATOR', 600, 520, pop(t, c.start + .3)) + (t > wt('ator', 'que') - .1 ? sub('o quê?', 600, 590, pop(t, wt('ator', 'que') - .1)) : ''); },
  roupa: (t, c) => { const tl = wt('roupa', 'leao'), tc = wt('roupa', 'cancer');
    let h = item(art('pvenus', () => I.planetArt('venus')), 600, 30, 330, pop(t, c.start + .2));
    h += item(art('sleao', () => I.signArt('leao')), 250, 70, 300, pop(t, tl)) + item(art('scancer', () => I.signArt('cancer')), 950, 70, 300, pop(t, tc));
    if (t > tl) h += sub('com brilho', 250, 445, pop(t, tl + .8)); if (t > tc) h += sub('com carinho', 950, 445, pop(t, tc + .8));
    return h + placa('SIGNO = ROUPA', 600, 540, pop(t, c.start + .3)); },
  cenario: (t, c) => { const lista = [['lar', 4], ['trabalho', 6], ['casamento', 7], ['amigos', 11]]; const td = wt('cenario', 'doze');
    if (t > td) return item(art('mandala', I.housesMandala), 600, -10, 560, pop(t, td, .5)) + placa('CASA = CENÁRIO', 600, 560, 1);
    return lista.map(([w, n], i) => item(art('h' + n, () => I.houseArt(n)), 160 + i * 290, 60, 260, pop(t, wt('cenario', w)))).join('') + placa('CASA = CENÁRIO', 600, 520, pop(t, c.start + .3)); },
  conversa: (t, c) => { const tb = wt('conversa', 'bem'), td = wt('conversa', 'discutem');
    let h = item(art('atri', () => I.aspectArt('trigono', 'se entendem')), 330, 40, 360, pop(t, tb - .3));
    h += item(art('aqua', () => I.aspectArt('quadratura', 'discutem')), 870, 40, 360, pop(t, td - .2));
    return h + placa('ASPECTO = CONVERSA', 600, 540, pop(t, c.start + .3)); },
  juntando: (t, c) => { const a = [['pvenus', () => I.planetArt('venus'), wt('juntando', 'venus'), 'o amor', wt('juntando', 'amor')], ['sleao', () => I.signArt('leao'), wt('juntando', 'leao'), 'com brilho', wt('juntando', 'brilho')], ['h4', () => I.houseArt(4), wt('juntando', 'casa'), 'em família', wt('juntando', 'familia')]];
    return a.map(([k, f, t0, lab, t1], i) => item(art(k, f), 200 + i * 400, 30, 320, pop(t, t0)) + (t > t1 - .1 ? sub(lab, 200 + i * 400, 455, pop(t, t1 - .1)) : '')).join('')
      + [0, 1].map(i => t > a[i + 1][2] ? `<div class="sub" style="left:${400 + i * 400}px;top:170px;transform:translate(-50%,0) scale(${pop(t, a[i + 1][2])});font-size:80px;color:#e9c46a">+</div>` : '').join(''); },
  resumo: (t, c) => { const it = [['PLANETA', 'ator', 'planeta'], ['SIGNO', 'roupa', 'signo'], ['CASA', 'cenário', 'casa'], ['ASPECTO', 'conversa', 'aspecto']];
    let h = it.map(([A, B, w], i) => { const t0 = wt('resumo', w); return `<div class="placa" style="left:${300 + (i % 2) * 600}px;top:${90 + Math.floor(i / 2) * 170}px;transform:translate(-50%,-50%) scale(${pop(t, t0)});font-size:46px">${A} = <span style="color:#7a2230">${B}</span></div>`; }).join('');
    const te = wt('resumo', 'exercicio'); if (t > te - .2) h += `<div class="placa" style="left:600px;top:480px;transform:translate(-50%,-50%) scale(${pop(t, te - .2)});background:#c9a45c">✎ Fazer exercício</div>`;
    return h; },
};

// sons das entradas (o Python lê esta lista e mistura os efeitos)
function registrarSons() {
  const S = (id) => CENAS.find(c => c.id === id);
  CENAS.forEach(c => { ev(c.start - .25, 'whoosh'); if (c.som === 'clique') ev(wt('foto', 'fotografia'), 'clique'); });
  ['data', 'hora', 'lugar'].forEach(w => ev(wt('dados', w), 'plin')); ev(wt('dados', 'exata') - .2, 'pop');
  ['sol', 'lua', 'venus'].forEach(w => ev(wt('ator', w), 'pop'));
  ev(wt('roupa', 'leao'), 'pop'); ev(wt('roupa', 'cancer'), 'pop');
  ['lar', 'trabalho', 'casamento', 'amigos'].forEach(w => ev(wt('cenario', w), 'pop')); ev(wt('cenario', 'doze'), 'plin');
  ev(wt('conversa', 'bem') - .3, 'plin'); ev(wt('conversa', 'discutem') - .2, 'pop');
  ['venus', 'leao', 'casa'].forEach(w => ev(wt('juntando', w), 'pop'));
  ['planeta', 'signo', 'casa', 'aspecto'].forEach(w => ev(wt('resumo', w), 'plin')); ev(wt('resumo', 'exercicio') - .2, 'pop');
  ['ator', 'roupa', 'cenario', 'conversa'].forEach(id => ev(S(id).start + .3, 'pop'));
}

const flash = [wt('foto', 'fotografia')];
return { DESENHO, registrarSons, flash };
};
