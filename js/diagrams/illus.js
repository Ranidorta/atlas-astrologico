// =====================================================================
// Ilustrações didáticas (SVG original, desenhado em código).
// Figuras simples e coloridas para quem aprende pela imagem:
// signos, planetas, elementos, modalidades, casas, aspectos, dignidades
// e cenas explicativas (teatro do mapa, estações, retrogradação…).
// Funcionam offline e se adaptam a qualquer tamanho de tela.
// =====================================================================

let uid = 0;
const INK = '#3b2a1a';
const SKIN = '#f2d2b3';
const st = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const mirror = (s) => `<g transform="translate(200,0) scale(-1,1)">${s}</g>`;
const star = (x, y, r, fill = '#ffe9a8') => { let p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" fill="${fill}"/>`; };
const eyes = (x1, x2, y, r = 3.6) => `<ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="${INK}"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="${INK}"/><circle cx="${x1 + 1.2}" cy="${y - 1.5}" r="1.1" fill="#fff"/><circle cx="${x2 + 1.2}" cy="${y - 1.5}" r="1.1" fill="#fff"/>`;
const smile = (x, y, w = 8) => `<path d="M${x - w} ${y} Q${x} ${y + w * .9} ${x + w} ${y}" fill="none" ${st(2.5)}/>`;

// Rostinho para planetas nas cenas (humor: feliz, neutro, triste, preocupado)
function face(x, y, r, mood = 'feliz') {
  const e = r * .32, ey = y - r * .15;
  let m = '';
  if (mood === 'feliz') m = `<path d="M${x - r * .35} ${y + r * .25} Q${x} ${y + r * .6} ${x + r * .35} ${y + r * .25}" fill="none" ${st(2.2)}/>`;
  if (mood === 'triste') m = `<path d="M${x - r * .3} ${y + r * .5} Q${x} ${y + r * .2} ${x + r * .3} ${y + r * .5}" fill="none" ${st(2.2)}/>`;
  if (mood === 'preocupado') m = `<path d="M${x - r * .3} ${y + r * .4} Q${x - r * .15} ${y + r * .3} ${x} ${y + r * .4} Q${x + r * .15} ${y + r * .5} ${x + r * .3} ${y + r * .4}" fill="none" ${st(2.2)}/>`;
  if (mood === 'neutro') m = `<path d="M${x - r * .25} ${y + r * .38} L${x + r * .25} ${y + r * .38}" ${st(2.2)}/>`;
  const brow = mood === 'preocupado' || mood === 'triste' ? `<path d="M${x - e - 4} ${ey - 7} L${x - e + 3} ${ey - 9}" ${st(1.8)}/><path d="M${x + e + 4} ${ey - 7} L${x + e - 3} ${ey - 9}" ${st(1.8)}/>` : '';
  return `<circle cx="${x - e}" cy="${ey}" r="${Math.max(2, r * .09)}" fill="${INK}"/><circle cx="${x + e}" cy="${ey}" r="${Math.max(2, r * .09)}" fill="${INK}"/>${brow}${m}`;
}

// Moldura em medalhão com fundo em degradê ------------------------------
const BG = {
  fogo: ['#ffe3bf', '#e0744a'], terra: ['#eef0c4', '#879a4c'], ar: ['#f4fafe', '#9cc4e2'], agua: ['#c9ecf5', '#2c6b9c'],
  noite: ['#34507e', '#0c1730'], neutro: ['#fff6e2', '#e2c88e'], rosa: ['#fff0f0', '#e6a9a9'], verde: ['#effae8', '#8cc07d'],
};
export function medal(inner, bg = 'neutro', label = '', sub = '') {
  const id = 'g' + (++uid); const [c1, c2] = BG[bg] || BG.neutro;
  const h = label ? (sub ? 252 : 232) : 200;
  const stars = bg === 'noite' ? [[40, 50], [160, 44], [150, 160], [52, 150], [30, 100], [172, 104], [100, 24]].map(([x, y], i) => star(x, y, i % 2 ? 3 : 4.5)).join('') : '';
  return `<svg class="illus" viewBox="0 0 200 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
  <defs><radialGradient id="${id}" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
  <clipPath id="${id}c"><circle cx="100" cy="100" r="92"/></clipPath></defs>
  <circle cx="100" cy="100" r="96" fill="#e9d49c" stroke="#b08a3e" stroke-width="2"/>
  <circle cx="100" cy="100" r="92" fill="url(#${id})"/>
  <g clip-path="url(#${id}c)">${stars}${inner}</g>
  ${label ? `<text x="100" y="${label && sub ? 222 : 224}" text-anchor="middle" font-family="Georgia, serif" font-size="21" font-weight="700" fill="var(--ink, #1a2740)">${label}</text>` : ''}
  ${sub ? `<text x="100" y="244" text-anchor="middle" font-family="-apple-system, Segoe UI, sans-serif" font-size="13" fill="var(--ink-2, #4a5670)">${sub}</text>` : ''}
</svg>`;
}

// ===================================================================== SIGNOS
const SIGN_ART = {
  aries: () => {
    const horn = `<path d="M88 78 C 72 50 36 56 40 88 C 43 112 72 112 72 94 C 72 83 62 81 59 89" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M88 78 C 72 50 36 56 40 88 C 43 112 72 112 72 94 C 72 83 62 81 59 89" fill="none" stroke="#ecd6a2" stroke-width="9" stroke-linecap="round"/>`;
    return `${horn}${mirror(horn)}
    <path d="M100 72 C 82 72 78 96 82 116 C 86 140 94 152 100 154 C 106 152 114 140 118 116 C 122 96 118 72 100 72 Z" fill="#fbf3df" ${st()}/>
    <circle cx="89" cy="77" r="9" fill="#fffaf0" ${st(2.5)}/><circle cx="111" cy="77" r="9" fill="#fffaf0" ${st(2.5)}/><circle cx="100" cy="71" r="10" fill="#fffaf0" ${st(2.5)}/>
    ${eyes(91, 109, 104)}<circle cx="95" cy="137" r="2" fill="${INK}"/><circle cx="105" cy="137" r="2" fill="${INK}"/>${smile(100, 143, 6)}`;
  },
  touro: () => {
    const horn = `<path d="M82 86 C 58 86 42 70 46 44 C 56 62 68 70 88 72 Z" fill="#f6ecd2" ${st()}/><ellipse cx="68" cy="98" rx="15" ry="8" transform="rotate(-20 68 98)" fill="#a86a3e" ${st()}/>`;
    return `${horn}${mirror(horn)}
    <path d="M78 80 Q100 66 122 80 Q130 104 124 126 Q120 156 100 158 Q80 156 76 126 Q70 104 78 80 Z" fill="#b97a4a" ${st()}/>
    <path d="M90 74 Q96 64 100 74 Q104 64 110 74" fill="#8a5530" ${st(2)}/>
    <ellipse cx="100" cy="138" rx="19" ry="13" fill="#f0c9a8" ${st(2.5)}/><circle cx="93" cy="137" r="2.6" fill="${INK}"/><circle cx="107" cy="137" r="2.6" fill="${INK}"/>
    <circle cx="100" cy="153" r="7" fill="none" stroke="#e0b44a" stroke-width="3.5"/>${eyes(88, 112, 104)}`;
  },
  gemeos: () => {
    const kid = (x, shirt, hair) => `<path d="M${x - 16} 160 L${x - 12} 104 Q${x} 92 ${x + 12} 104 L${x + 16} 160 Z" fill="${shirt}" ${st()}/>
      <circle cx="${x}" cy="76" r="15" fill="${SKIN}" ${st()}/><path d="M${x - 15} 74 Q${x - 14} 57 ${x} 57 Q${x + 15} 57 ${x + 15} 74 Q${x + 6} 64 ${x} 66 Q${x - 7} 64 ${x - 15} 74 Z" fill="${hair}" ${st(2)}/>
      ${eyes(x - 5, x + 5, 77, 2.4)}${smile(x, 83, 4)}`;
    return `${kid(74, '#5d86b8', '#7a4b2a')}${kid(126, '#e08a5a', '#7a4b2a')}
    <path d="M86 112 Q100 124 114 112" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M86 112 Q100 124 114 112" fill="none" stroke="${SKIN}" stroke-width="5" stroke-linecap="round"/>
    ${star(74, 38, 8, '#fff3c4')}${star(126, 38, 8, '#fff3c4')}`;
  },
  cancer: () => {
    const C = '#e2704f';
    const side = `<path d="M70 124 L46 138 M72 132 L50 150 M78 138 L60 160" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M70 124 L46 138 M72 132 L50 150 M78 138 L60 160" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M74 110 L54 88" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M74 110 L54 88" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <path d="M54 90 C 34 88 28 62 44 52 C 46 64 50 68 60 68 C 56 74 60 84 54 90 Z" fill="${C}" ${st()}/>
      <path d="M90 98 L86 78" ${st(3)}/><circle cx="86" cy="74" r="7" fill="#fff" ${st(2.5)}/><circle cx="87" cy="75" r="3" fill="${INK}"/>`;
    return `${side}${mirror(side)}<ellipse cx="100" cy="120" rx="38" ry="26" fill="${C}" ${st()}/>${smile(100, 122, 9)}<circle cx="82" cy="114" r="4" fill="#f7a58a"/><circle cx="118" cy="114" r="4" fill="#f7a58a"/>`;
  },
  leao: () => {
    let mane = ''; for (let i = 0; i < 14; i++) { const a = i * Math.PI * 2 / 14; mane += `<circle cx="${(100 + 50 * Math.cos(a)).toFixed(1)}" cy="${(104 + 50 * Math.sin(a)).toFixed(1)}" r="17" fill="#c9782f" ${st(2.5)}/>`; }
    return `${mane}<circle cx="100" cy="104" r="50" fill="#c9782f"/>
    <circle cx="76" cy="74" r="10" fill="#e9b356" ${st(2.5)}/><circle cx="124" cy="74" r="10" fill="#e9b356" ${st(2.5)}/>
    <circle cx="100" cy="106" r="35" fill="#f0c25e" ${st()}/><ellipse cx="100" cy="121" rx="15" ry="11" fill="#fbe7b5"/>
    <path d="M93 112 L107 112 L100 119 Z" fill="#7a3b2a"/><path d="M100 119 Q95 127 89 123 M100 119 Q105 127 111 123" fill="none" ${st(2.5)}/>${eyes(88, 112, 100)}`;
  },
  virgem: () => {
    let wheat = `<path d="M128 164 L142 66" stroke="#9c7a2e" stroke-width="3.5"/>`;
    for (let i = 0; i < 5; i++) { const y = 76 + i * 8, x = 142 - (y - 66) * 14 / 98; wheat += `<ellipse cx="${(x - 5).toFixed(1)}" cy="${y}" rx="3.5" ry="7" transform="rotate(-30 ${(x - 5).toFixed(1)} ${y})" fill="#e7bb4c" ${st(1.5)}/><ellipse cx="${(x + 5).toFixed(1)}" cy="${y}" rx="3.5" ry="7" transform="rotate(30 ${(x + 5).toFixed(1)} ${y})" fill="#e7bb4c" ${st(1.5)}/>`; }
    wheat += `<ellipse cx="142" cy="64" rx="3.5" ry="7" fill="#e7bb4c" ${st(1.5)}/>`;
    return `<path d="M78 82 Q76 48 100 48 Q124 48 122 82 Q124 114 112 120 L88 120 Q76 114 78 82 Z" fill="#8a5a33" ${st()}/>
    <path d="M100 98 L64 170 L136 170 Z" fill="#f4ecd6" ${st()}/><path d="M84 132 L116 132" stroke="#c9a45c" stroke-width="5"/>
    <circle cx="100" cy="80" r="17" fill="${SKIN}" ${st()}/><path d="M84 76 Q92 62 116 72 Q108 60 96 62 Q86 64 84 76 Z" fill="#8a5a33"/>
    <path d="M92 80 q3 3 6 0 M102 80 q3 3 6 0" fill="none" ${st(2)}/>${smile(100, 88, 4)}
    <path d="M110 116 L134 124" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M110 116 L134 124" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/>${wheat}`;
  },
  libra: () => {
    const G = '#e2bd62';
    const pan = (x) => `<path d="M${x} 72 L${x - 18} 118 M${x} 72 L${x + 18} 118" ${st(2)}/><path d="M${x - 22} 118 Q${x} 142 ${x + 22} 118 Z" fill="${G}" ${st(2.5)}/>`;
    return `${pan(52)}${pan(148)}<path d="M80 164 L120 164 L112 150 L88 150 Z" fill="${G}" ${st()}/>
    <rect x="96" y="60" width="8" height="92" fill="${G}" ${st(2.5)}/><rect x="44" y="66" width="112" height="8" rx="4" fill="${G}" ${st(2.5)}/><circle cx="100" cy="56" r="8" fill="${G}" ${st(2.5)}/>`;
  },
  escorpiao: () => {
    const C = '#9b3f3f';
    const claw = `<path d="M70 116 L50 98" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M70 116 L50 98" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 100 C 32 98 32 76 46 76 L50 88 L57 80 C 62 92 58 100 50 100 Z" fill="${C}" ${st(2.5)}/>`;
    let legs = ''; [80, 92, 104].forEach(x => { legs += `<path d="M${x} 112 L${x - 8} 94 M${x} 134 L${x - 8} 152" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`; });
    const tail = [[122, 120, 11], [138, 108, 10], [147, 91, 9], [145, 74, 8], [134, 63, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C}" ${st(2.5)}/>`).join('');
    return `${legs}${claw}<g transform="translate(0,246) scale(1,-1)">${claw}</g>${tail}<path d="M128 60 L112 62 L122 72 Z" fill="${INK}"/>
    <ellipse cx="94" cy="123" rx="30" ry="17" fill="${C}" ${st()}/><circle cx="73" cy="118" r="3" fill="#fff"/><circle cx="73" cy="128" r="3" fill="#fff"/>`;
  },
  sagitario: () => `<path d="M60 76 Q132 68 124 140" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M60 76 Q132 68 124 140" fill="none" stroke="#a86a3a" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 76 L76 124 L124 140" fill="none" stroke="${INK}" stroke-width="1.8"/>
    <path d="M76 124 L150 50" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M76 124 L150 50" stroke="#f0cf73" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="160,40 140,48 152,60" fill="#f0cf73" ${st(2.5)}/><polygon points="78,122 62,120 70,112" fill="#d9603e" ${st(2)}/><polygon points="78,122 80,138 88,130" fill="#d9603e" ${st(2)}/>
    ${star(150, 132, 9, '#fff3c4')}${star(48, 48, 6, '#fff3c4')}`,
  capricornio: () => {
    const horn = `<path d="M92 72 C 86 46 70 34 54 38" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M92 72 C 86 46 70 34 54 38" fill="none" stroke="#dcc79c" stroke-width="7" stroke-linecap="round"/><ellipse cx="74" cy="88" rx="13" ry="6" transform="rotate(-25 74 88)" fill="#cfc3b0" ${st(2.5)}/>`;
    return `<path d="M96 140 C 94 174 142 178 152 150 C 158 132 142 120 132 130 C 126 138 132 146 138 142" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>
    <path d="M96 140 C 94 174 142 178 152 150 C 158 132 142 120 132 130 C 126 138 132 146 138 142" fill="none" stroke="#5b9bb5" stroke-width="11" stroke-linecap="round"/>
    <path d="M138 140 L160 150 L150 130 Z" fill="#5b9bb5" ${st(2.5)}/>
    ${horn}${mirror(horn)}<path d="M100 66 C 84 66 82 90 86 108 C 90 126 94 136 100 140 C 106 136 110 126 114 108 C 118 90 116 66 100 66 Z" fill="#e3d8c4" ${st()}/>
    <path d="M94 136 L100 158 L106 136 Z" fill="#a89a85" ${st(2.5)}/>${eyes(92, 108, 98)}<circle cx="96" cy="124" r="1.8" fill="${INK}"/><circle cx="104" cy="124" r="1.8" fill="${INK}"/>`;
  },
  aquario: () => `<path d="M120 80 C 132 100 112 118 126 138 C 136 152 124 164 130 178" fill="none" stroke="#3f86c4" stroke-width="7" stroke-linecap="round"/>
    <path d="M110 84 C 118 104 100 122 110 142 C 118 156 108 166 112 180" fill="none" stroke="#7fb8e6" stroke-width="5" stroke-linecap="round"/>
    <circle cx="140" cy="150" r="4" fill="#3f86c4"/><circle cx="98" cy="160" r="3.5" fill="#3f86c4"/><circle cx="146" cy="118" r="3" fill="#7fb8e6"/>
    <g transform="rotate(50 88 100)"><path d="M78 62 L98 62 L96 72 Q118 86 114 112 Q110 136 88 138 Q66 136 62 112 Q58 86 80 72 Z" fill="#c9784a" ${st()}/>
    <path d="M65 100 Q88 108 111 100" fill="none" stroke="#f3d7a0" stroke-width="4"/><path d="M80 74 C 60 70 56 92 66 98" fill="none" ${st(3)}/><path d="M96 74 C 116 70 120 92 110 98" fill="none" ${st(3)}/></g>`,
  peixes: () => {
    const fish = (x, y, dir, c) => { const s = dir; return `<g transform="translate(${x},${y}) scale(${s},1)"><polygon points="20,0 38,-13 38,13" fill="${c}" ${st(2.5)}/><ellipse cx="0" cy="0" rx="26" ry="14" fill="${c}" ${st()}/><path d="M6 -12 Q12 0 6 12" fill="none" ${st(2)}/><circle cx="-14" cy="-3" r="3.2" fill="${INK}"/><circle cx="-13" cy="-4" r="1" fill="#fff"/></g>`; };
    return `<path d="M60 76 C 26 108 52 152 100 150 C 132 148 150 140 142 128" fill="none" stroke="#f6e7c1" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>
    ${fish(86, 72, 1, '#f08c6a')}${fish(116, 128, -1, '#f5c15c')}<circle cx="150" cy="60" r="5" fill="none" stroke="#e6f6fb" stroke-width="2"/><circle cx="160" cy="46" r="3" fill="none" stroke="#e6f6fb" stroke-width="2"/><circle cx="40" cy="140" r="4" fill="none" stroke="#e6f6fb" stroke-width="2"/>`;
  },
};
const SIGN_INFO = {
  aries: ['fogo', 'Áries', 'o carneiro', 'O carneiro vai na frente: iniciativa, coragem, começar.'],
  touro: ['terra', 'Touro', 'o touro', 'O touro firme no pasto: calma, constância, prazer e segurança.'],
  gemeos: ['ar', 'Gêmeos', 'os gêmeos', 'Dois irmãos conversando: curiosidade, troca, palavras e ideias.'],
  cancer: ['agua', 'Câncer', 'o caranguejo', 'O caranguejo leva a casa nas costas: proteção, lar, cuidado e memória.'],
  leao: ['fogo', 'Leão', 'o leão', 'O leão é o rei que brilha: generosidade, orgulho, criatividade.'],
  virgem: ['terra', 'Virgem', 'a donzela com o trigo', 'A moça que colhe e separa o trigo: cuidado, detalhe, utilidade.'],
  libra: ['ar', 'Libra', 'a balança', 'A balança procura o equilíbrio: justiça, harmonia, parceria.'],
  escorpiao: ['agua', 'Escorpião', 'o escorpião', 'O escorpião vai fundo e se defende: intensidade, segredo, transformação.'],
  sagitario: ['fogo', 'Sagitário', 'o arco e a flecha', 'A flecha mira longe: viagem, fé, otimismo, sabedoria.'],
  capricornio: ['terra', 'Capricórnio', 'a cabra-peixe', 'A cabra sobe a montanha passo a passo: esforço, responsabilidade, metas.'],
  aquario: ['ar', 'Aquário', 'o aguadeiro', 'O jarro que derrama para todos: ideias novas, amizade, coletivo.'],
  peixes: ['agua', 'Peixes', 'os dois peixes', 'Dois peixes no mesmo mar: sensibilidade, imaginação, compaixão.'],
};
export function signArt(id, withLabel = true) { const [el, name, fig] = SIGN_INFO[id]; return medal(SIGN_ART[id](), el, withLabel ? name : '', withLabel ? fig : ''); }
export const signHook = (id) => SIGN_INFO[id][3];

// ===================================================================== PLANETAS
const PLANET_ART = {
  sol: () => { let rays = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + .16, c = a - .16; rays += `<polygon points="${(100 + 44 * Math.cos(c)).toFixed(1)},${(100 + 44 * Math.sin(c)).toFixed(1)} ${(100 + 70 * Math.cos(a)).toFixed(1)},${(100 + 70 * Math.sin(a)).toFixed(1)} ${(100 + 44 * Math.cos(b)).toFixed(1)},${(100 + 44 * Math.sin(b)).toFixed(1)}" fill="#f7b733" ${st(2)}/>`; }
    return `${rays}<circle cx="100" cy="100" r="44" fill="#ffd65a" ${st()}/><circle cx="80" cy="110" r="6" fill="#f7a26a" opacity=".7"/><circle cx="120" cy="110" r="6" fill="#f7a26a" opacity=".7"/>${face(100, 100, 44, 'feliz')}`; },
  lua: () => { const m = 'm' + (++uid); return `<defs><mask id="${m}"><rect width="200" height="200" fill="#fff"/><circle cx="124" cy="86" r="42" fill="#000"/></mask></defs>
    <circle cx="96" cy="100" r="50" fill="#f6e8b8" ${st()} mask="url(#${m})"/><circle cx="74" cy="90" r="6" fill="#e4d29a" mask="url(#${m})"/><circle cx="70" cy="122" r="8" fill="#e4d29a" mask="url(#${m})"/>
    <path d="M62 104 q5 4 10 0" fill="none" ${st(2.2)}/>${star(150, 130, 7)}${star(140, 60, 5)}`; },
  mercurio: () => { const wing = `<path d="M72 96 C 50 76 30 80 24 90 C 38 90 46 94 50 98 C 38 98 30 104 28 112 C 42 110 56 108 72 106 Z" fill="#fff" ${st(2.5)}/><path d="M40 92 L60 98 M38 106 L60 104" ${st(1.5)}/>`;
    return `${wing}${mirror(wing)}<circle cx="100" cy="100" r="30" fill="#bdb6ad" ${st()}/><circle cx="90" cy="88" r="5" fill="#a39b91"/><circle cx="112" cy="112" r="6" fill="#a39b91"/>${face(100, 102, 30, 'feliz')}
    <rect x="84" y="140" width="32" height="22" rx="2" fill="#fff" ${st(2.5)}/><path d="M84 140 L100 153 L116 140" fill="none" ${st(2)}/>`; },
  venus: () => `<circle cx="96" cy="104" r="36" fill="#f2b8c6" ${st()}/><path d="M70 96 Q96 84 122 98 M72 116 Q96 106 120 118" fill="none" stroke="#e595aa" stroke-width="4"/>${face(96, 104, 36, 'feliz')}
    <path d="M146 72 C 146 62 132 58 128 68 C 124 58 110 62 110 72 C 110 84 128 92 128 96 C 128 92 146 84 146 72 Z" fill="#e64b6b" ${st(2.5)}/>
    <circle cx="52" cy="62" r="8" fill="#f5a3b8" ${st(2)}/><circle cx="52" cy="62" r="3" fill="#f7d36b"/><path d="M52 70 L52 92" stroke="#5b9a4e" stroke-width="3"/>`,
  marte: () => `<path d="M46 156 L150 52" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M46 156 L150 52" stroke="#c9c2b8" stroke-width="5" stroke-linecap="round"/>
    <polygon points="162,40 140,50 152,62" fill="#c9c2b8" ${st(2.5)}/><circle cx="100" cy="104" r="36" fill="#d0573a" ${st()}/><circle cx="86" cy="92" r="7" fill="#b2442c"/><circle cx="116" cy="122" r="5" fill="#b2442c"/>${face(100, 104, 36, 'neutro')}
    <path d="M86 86 L94 90 M114 86 L106 90" ${st(2.5)}/>`,
  jupiter: () => { const c = 'c' + (++uid); return `<defs><clipPath id="${c}"><circle cx="100" cy="110" r="48"/></clipPath></defs>
    <circle cx="100" cy="110" r="48" fill="#e6b886"/><g clip-path="url(#${c})"><rect x="40" y="76" width="120" height="10" fill="#c8875a"/><rect x="40" y="96" width="120" height="7" fill="#f4d9b0"/><rect x="40" y="118" width="120" height="12" fill="#c8875a"/><rect x="40" y="140" width="120" height="8" fill="#f4d9b0"/><ellipse cx="124" cy="126" rx="10" ry="6" fill="#b9553a"/></g>
    <circle cx="100" cy="110" r="48" fill="none" ${st()}/>${face(100, 106, 40, 'feliz')}
    <path d="M70 58 L76 30 L88 46 L100 24 L112 46 L124 30 L130 58 Z" fill="#f2c94c" ${st(2.5)}/><circle cx="100" cy="46" r="4" fill="#e64b6b"/>`; },
  saturno: () => `<g transform="rotate(-16 100 100)"><path d="M34 100 A66 17 0 0 1 166 100" fill="none" stroke="${INK}" stroke-width="10"/><path d="M34 100 A66 17 0 0 1 166 100" fill="none" stroke="#d9b866" stroke-width="6"/></g>
    <circle cx="100" cy="100" r="34" fill="#ecd294" ${st()}/>${face(100, 96, 34, 'neutro')}
    <g transform="rotate(-16 100 100)"><path d="M34 100 A66 17 0 0 0 166 100" fill="none" stroke="${INK}" stroke-width="10"/><path d="M34 100 A66 17 0 0 0 166 100" fill="none" stroke="#d9b866" stroke-width="6"/></g>
    <path d="M140 140 L164 140 L152 154 L164 168 L140 168 L152 154 Z" fill="#f6ecd2" ${st(2.5)}/><path d="M146 166 L158 166 L152 158 Z" fill="#e2bd62"/>`,
  urano: () => `<g transform="rotate(80 100 104)"><ellipse cx="100" cy="104" rx="62" ry="13" fill="none" stroke="#bfe9e6" stroke-width="5"/></g>
    <circle cx="100" cy="104" r="32" fill="#8fd6d6" ${st()}/>${face(100, 104, 32, 'feliz')}
    <polygon points="150,36 132,72 146,72 136,100 164,60 150,60 160,36" fill="#ffd84d" ${st(2.5)}/>`,
  netuno: () => `<path d="M0 166 Q25 154 50 166 T100 166 T150 166 T200 166 L200 200 L0 200 Z" fill="#4c8fd1" opacity=".8"/>
    <path d="M152 170 L152 64" ${st(6)}/><path d="M152 170 L152 64" stroke="#f0cf73" stroke-width="3"/><path d="M136 80 L136 62 M168 80 L168 62 M136 80 Q152 92 168 80" fill="none" ${st(5)}/><path d="M136 80 L136 62 M168 80 L168 62 M136 80 Q152 92 168 80" fill="none" stroke="#f0cf73" stroke-width="2.5"/>
    <polygon points="152,52 147,64 157,64" fill="#f0cf73" ${st(2)}/><polygon points="136,52 132,64 140,64" fill="#f0cf73" ${st(2)}/><polygon points="168,52 164,64 172,64" fill="#f0cf73" ${st(2)}/>
    <circle cx="86" cy="104" r="36" fill="#3f6fd1" ${st()}/><path d="M60 98 Q86 88 110 100" fill="none" stroke="#7aa3ea" stroke-width="4"/>${face(86, 106, 36, 'feliz')}`,
  plutao: () => `<circle cx="80" cy="104" r="26" fill="#8a7a74" ${st()}/><circle cx="72" cy="96" r="4" fill="#6f625d"/>${face(80, 106, 26, 'neutro')}
    <circle cx="140" cy="76" r="14" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="140" cy="76" r="14" fill="none" stroke="#e2bd62" stroke-width="5"/>
    <path d="M140 90 L140 150 M140 134 L152 134 M140 146 L150 146" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M140 90 L140 150 M140 134 L152 134 M140 146 L150 146" stroke="#e2bd62" stroke-width="4" stroke-linecap="round"/>`,
};
const PLANET_INFO = {
  sol: ['Sol', 'o centro e a luz', 'O Sol é o "eu": o centro que dá luz e vida, como o Sol no meio do sistema.'],
  lua: ['Lua', 'as emoções e o cuidado', 'A Lua é como nos sentimos e do que precisamos para estar bem: muda de fase, como as emoções.'],
  mercurio: ['Mercúrio', 'o mensageiro', 'Mercúrio é o mensageiro de asas: fala, pensa, escreve, negocia.'],
  venus: ['Vênus', 'o amor e o belo', 'Vênus é o coração e a flor: amor, beleza, prazer e o que valorizamos.'],
  marte: ['Marte', 'a ação e a coragem', 'Marte é a lança: vontade, ação, coragem, defesa (e às vezes briga).'],
  jupiter: ['Júpiter', 'o rei generoso', 'Júpiter é o rei grande e generoso: crescimento, sorte, fé, sabedoria.'],
  saturno: ['Saturno', 'o tempo e o limite', 'Saturno é o anel e a ampulheta: tempo, regras, limites, maturidade.'],
  urano: ['Urano', 'o raio da mudança', 'Urano é o raio: mudanças súbitas, liberdade, invenção.'],
  netuno: ['Netuno', 'o mar dos sonhos', 'Netuno é o oceano: sonho, inspiração, fé, e também ilusão.'],
  plutao: ['Plutão', 'a chave do que é profundo', 'Plutão é a chave do porão: poder, crise e renascimento.'],
};
export function planetArt(id, withLabel = true) { const [name, sub] = PLANET_INFO[id]; return medal(PLANET_ART[id](), 'noite', withLabel ? name : '', withLabel ? sub : ''); }
export const planetHook = (id) => PLANET_INFO[id][2];

// ===================================================================== ELEMENTOS / MODALIDADES / POLARIDADE
const ELEMENT_ART = {
  fogo: () => `<path d="M100 36 C 122 68 144 86 140 120 C 136 150 118 166 100 166 C 82 166 62 150 60 120 C 58 96 74 84 80 66 C 86 84 92 92 98 92 C 96 74 94 56 100 36 Z" fill="#f2762e" ${st()}/>
    <path d="M100 90 C 112 108 124 118 120 136 C 118 152 110 158 100 158 C 90 158 80 150 80 136 C 80 122 90 116 92 104 C 96 112 100 112 102 112 C 100 104 98 98 100 90 Z" fill="#ffd34d"/>`,
  terra: () => `<path d="M10 150 L70 62 L102 108 L126 78 L190 150 Z" fill="#8a9a4f" ${st()}/><path d="M70 62 L58 80 L66 76 L72 84 L80 76 Z" fill="#fff"/><path d="M126 78 L116 92 L124 90 L130 96 L136 90 Z" fill="#fff"/>
    <rect x="0" y="150" width="200" height="50" fill="#8a5a33"/><path d="M100 150 L100 124" stroke="#4f8a3a" stroke-width="4"/><path d="M100 132 C 88 120 80 126 82 132 C 90 136 96 134 100 132 Z M100 128 C 112 114 122 120 120 128 C 112 132 104 130 100 128 Z" fill="#6cb04f" ${st(2)}/>`,
  ar: () => { const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-22" cy="4" r="16" fill="#fff"/><circle cx="0" cy="-8" r="22" fill="#fff"/><circle cx="24" cy="4" r="16" fill="#fff"/><rect x="-38" y="4" width="78" height="16" rx="8" fill="#fff"/></g>`;
    return `${cloud(70, 66, 1)}${cloud(138, 112, .75)}<path d="M28 116 Q80 108 104 120 Q124 132 112 142 Q102 148 98 138" fill="none" stroke="#5a86ad" stroke-width="5" stroke-linecap="round"/>
    <path d="M40 140 Q90 136 120 148 Q150 160 138 170" fill="none" stroke="#5a86ad" stroke-width="5" stroke-linecap="round"/><path d="M60 92 Q100 88 126 94" fill="none" stroke="#5a86ad" stroke-width="4" stroke-linecap="round"/>`; },
  agua: () => `<path d="M100 34 C 120 70 138 90 138 116 C 138 142 120 158 100 158 C 80 158 62 142 62 116 C 62 90 80 70 100 34 Z" fill="#4f9bd6" ${st()}/><path d="M84 108 Q82 128 96 138" fill="none" stroke="#c9e6fb" stroke-width="6" stroke-linecap="round"/>
    <path d="M0 168 Q25 156 50 168 T100 168 T150 168 T200 168 L200 200 L0 200 Z" fill="#2f78b8"/><path d="M0 182 Q25 172 50 182 T100 182 T150 182 T200 182 L200 200 L0 200 Z" fill="#1f5f99"/>`,
};
const ELEMENT_INFO = {
  fogo: ['Fogo', 'quente e seco', 'Fogo é chama: entusiasmo, ação, coragem. Áries, Leão, Sagitário.'],
  terra: ['Terra', 'frio e seco', 'Terra é chão e montanha: prática, paciência, concreto. Touro, Virgem, Capricórnio.'],
  ar: ['Ar', 'quente e úmido', 'Ar é vento e nuvem: ideias, conversa, contato. Gêmeos, Libra, Aquário.'],
  agua: ['Água', 'frio e úmido', 'Água é gota e mar: sentimento, intuição, cuidado. Câncer, Escorpião, Peixes.'],
};
export function elementArt(id, withLabel = true) { const [name, sub] = ELEMENT_INFO[id]; return medal(ELEMENT_ART[id](), id, withLabel ? name : '', withLabel ? sub : ''); }
export const elementHook = (id) => ELEMENT_INFO[id][2];

const MODALITY_ART = {
  cardinal: () => `<rect x="0" y="146" width="200" height="54" fill="#8a5a33"/><ellipse cx="100" cy="150" rx="14" ry="8" fill="#c9905a" ${st(2.5)}/>
    <path d="M100 148 L100 104" stroke="#4f8a3a" stroke-width="5"/><path d="M100 118 C 82 100 70 108 72 118 C 84 124 94 122 100 118 Z M100 112 C 118 92 132 100 128 112 C 118 118 106 116 100 112 Z" fill="#6cb04f" ${st(2)}/>
    <path d="M150 128 L150 58" ${st(6)}/><polygon points="150,40 136,62 164,62" fill="#e0744a" ${st(2.5)}/><circle cx="46" cy="60" r="18" fill="#ffd65a" ${st(2.5)}/>`,
  fixo: () => `<rect x="0" y="150" width="200" height="50" fill="#8a5a33"/><path d="M92 150 L94 100 L106 100 L108 150 Z" fill="#8a5a33" ${st()}/>
    <path d="M94 150 Q80 162 66 164 M106 150 Q120 162 136 164 M100 150 L100 170" fill="none" ${st(4)}/>
    <circle cx="100" cy="74" r="38" fill="#4f9a45" ${st()}/><circle cx="70" cy="94" r="24" fill="#5aa94f" ${st()}/><circle cx="130" cy="94" r="24" fill="#5aa94f" ${st()}/><circle cx="84" cy="66" r="4" fill="#e64b4b"/><circle cx="116" cy="80" r="4" fill="#e64b4b"/><circle cx="96" cy="94" r="4" fill="#e64b4b"/>`,
  mutavel: () => `<path d="M100 74 L100 140" ${st(5)}/><path d="M100 76 Q92 58 84 54 M100 76 Q108 58 116 54" fill="none" ${st(2.5)}/>
    <path d="M98 90 C 70 50 30 60 40 92 C 46 110 80 112 98 100 Z" fill="#8e6fd1" ${st()}/><path d="M102 90 C 130 50 170 60 160 92 C 154 110 120 112 102 100 Z" fill="#8e6fd1" ${st()}/>
    <path d="M98 104 C 74 110 60 134 76 144 C 90 150 98 128 98 112 Z" fill="#e88ab5" ${st()}/><path d="M102 104 C 126 110 140 134 124 144 C 110 150 102 128 102 112 Z" fill="#e88ab5" ${st()}/>
    <circle cx="66" cy="80" r="7" fill="#ffd65a"/><circle cx="134" cy="80" r="7" fill="#ffd65a"/>`,
};
const MODALITY_INFO = {
  cardinal: ['Cardinal', 'começar', 'Cardinal é a semente que brota: começa as coisas. Áries, Câncer, Libra, Capricórnio.'],
  fixo: ['Fixo', 'manter', 'Fixo é a árvore com raízes: mantém e sustenta. Touro, Leão, Escorpião, Aquário.'],
  mutavel: ['Mutável', 'adaptar', 'Mutável é a borboleta: se adapta e se transforma. Gêmeos, Virgem, Sagitário, Peixes.'],
};
export function modalityArt(id, withLabel = true) { const [name, sub] = MODALITY_INFO[id]; return medal(MODALITY_ART[id](), id === 'fixo' ? 'verde' : 'neutro', withLabel ? name : '', withLabel ? sub : ''); }
export const modalityHook = (id) => MODALITY_INFO[id][2];

export function polarityArt() {
  return `<svg class="illus wide" viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Polaridades">
  <rect x="10" y="10" width="185" height="170" rx="16" fill="#ffe9b0" stroke="#b08a3e" stroke-width="2"/>
  <rect x="205" y="10" width="185" height="170" rx="16" fill="#1d3156" stroke="#b08a3e" stroke-width="2"/>
  <g transform="translate(22,15) scale(.8)">${PLANET_ART.sol()}</g>
  <g transform="translate(218,15) scale(.8)">${PLANET_ART.lua()}</g>
  <text x="102" y="208" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="var(--ink, #1a2740)">Positiva: sai, age</text>
  <text x="298" y="208" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="var(--ink, #1a2740)">Negativa: recebe, guarda</text>
  <text x="102" y="226" text-anchor="middle" font-size="12" fill="var(--ink-2, #4a5670)">fogo e ar</text><text x="298" y="226" text-anchor="middle" font-size="12" fill="var(--ink-2, #4a5670)">terra e água</text>
</svg>`;
}

// ===================================================================== CASAS
const HOUSE_ICON = {
  1: `<circle cx="0" cy="-9" r="8" fill="${SKIN}" ${st(2)}/><path d="M-13 17 Q-13 1 0 1 Q13 1 13 17 Z" fill="#e0744a" ${st(2)}/>`,
  2: `<path d="M-13 17 Q-17 0 -6 -6 L-9 -14 L9 -14 L6 -6 Q17 0 13 17 Z" fill="#e2bd62" ${st(2)}/><text x="0" y="12" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">$</text>`,
  3: `<rect x="-16" y="-14" width="32" height="22" rx="6" fill="#fff" ${st(2)}/><path d="M-8 8 L-12 17 L0 8" fill="#fff" ${st(2)}/><circle cx="-7" cy="-3" r="2.3" fill="${INK}"/><circle cx="0" cy="-3" r="2.3" fill="${INK}"/><circle cx="7" cy="-3" r="2.3" fill="${INK}"/>`,
  4: `<path d="M-15 1 L0 -14 L15 1" fill="#c9503a" ${st(2)}/><rect x="-11" y="0" width="22" height="16" fill="#f6e3c0" ${st(2)}/><rect x="-3" y="5" width="6" height="11" fill="#8a5a33"/>`,
  5: `<path d="M0 16 C -6 10 -17 4 -17 -5 C -17 -13 -6 -16 0 -8 C 6 -16 17 -13 17 -5 C 17 4 6 10 0 16 Z" fill="#e64b6b" ${st(2)}/>`,
  6: `<rect x="-5" y="-16" width="10" height="32" rx="2" fill="#4caf6a" ${st(2)}/><rect x="-16" y="-5" width="32" height="10" rx="2" fill="#4caf6a" ${st(2)}/><rect x="-4" y="-4" width="8" height="8" fill="#4caf6a"/>`,
  7: `<circle cx="-6" cy="2" r="10" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="-6" cy="2" r="10" fill="none" stroke="#e2bd62" stroke-width="3"/><circle cx="6" cy="2" r="10" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="6" cy="2" r="10" fill="none" stroke="#e2bd62" stroke-width="3"/>`,
  8: `<circle cx="-8" cy="-6" r="8" fill="none" stroke="${INK}" stroke-width="6"/><circle cx="-8" cy="-6" r="8" fill="none" stroke="#b08a3e" stroke-width="3"/><path d="M-2 0 L14 16 M8 10 L12 6 M12 14 L16 10" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M-2 0 L14 16 M8 10 L12 6 M12 14 L16 10" stroke="#b08a3e" stroke-width="2.5" stroke-linecap="round"/>`,
  9: `<path d="M0 -8 Q-9 -14 -18 -10 L-18 12 Q-9 8 0 14 Q9 8 18 12 L18 -10 Q9 -14 0 -8 Z" fill="#fff" ${st(2)}/><path d="M0 -8 L0 14" ${st(2)}/><path d="M-13 -3 L-5 -1 M-13 3 L-5 5 M5 -1 L13 -3 M5 5 L13 3" stroke="#7b8196" stroke-width="1.5"/>`,
  10: `<path d="M-18 16 L-2 -8 L6 4 L10 -2 L18 16 Z" fill="#7d8f9e" ${st(2)}/><path d="M-2 -8 L-2 -18" ${st(2)}/><path d="M-2 -18 L9 -15 L-2 -12 Z" fill="#e64b4b"/>`,
  11: `<circle cx="-11" cy="-4" r="6" fill="${SKIN}" ${st(1.6)}/><circle cx="11" cy="-4" r="6" fill="${SKIN}" ${st(1.6)}/><path d="M-20 14 Q-20 3 -11 3 Q-2 3 -2 14 Z M2 14 Q2 3 11 3 Q20 3 20 14 Z" fill="#5d86b8" ${st(1.6)}/><circle cx="0" cy="-8" r="7" fill="${SKIN}" ${st(1.6)}/><path d="M-10 16 Q-10 1 0 1 Q10 1 10 16 Z" fill="#e2bd62" ${st(1.6)}/>`,
  12: `<path d="M4 -16 A16 16 0 1 0 14 10 A13 13 0 1 1 4 -16 Z" fill="#c9c3e6" ${st(2)}/><path d="M12 -12 l2 4 4 1 -3 3 1 4 -4-2 -4 2 1-4 -3-3 4-1 Z" fill="#ffe9a8"/>`,
};
export const HOUSE_WORDS = {
  1: ['Eu', 'corpo, aparência, jeito de começar'], 2: ['Dinheiro', 'bens, recursos, o que eu valorizo'], 3: ['Conversa', 'irmãos, vizinhos, escrita, passeios curtos'],
  4: ['Lar', 'família, raízes, casa, o fim da vida'], 5: ['Alegria', 'amor, filhos, lazer, criatividade'], 6: ['Rotina e saúde', 'trabalho do dia a dia, cuidados'],
  7: ['Parceria', 'casamento, sócios, o outro'], 8: ['Partilha e transformação', 'dinheiro dos outros, heranças, crises'], 9: ['Horizontes', 'viagens longas, estudos, fé'],
  10: ['Carreira', 'profissão, reputação, metas'], 11: ['Amigos', 'grupos, apoio, esperanças'], 12: ['Recolhimento', 'o que é oculto, retiro, espiritualidade'],
};
export function houseIcon(n, size = 48) { return `<svg viewBox="-24 -24 48 48" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${HOUSE_ICON[n]}</svg>`; }
export function houseArt(n, withLabel = true) {
  return medal(`<g transform="translate(100,100) scale(3.6)">${HOUSE_ICON[n]}</g><text x="30" y="56" font-family="Georgia, serif" font-size="30" font-weight="700" fill="${INK}" opacity=".5">${n}</text>`, 'neutro', withLabel ? `Casa ${n}` : '', withLabel ? HOUSE_WORDS[n][0] : '');
}
export function housesMandala() {
  const R = 150, cx = 180, cy = 170;
  const pt = (lon, r) => [cx - r * Math.cos(lon * Math.PI / 180), cy + r * Math.sin(lon * Math.PI / 180)];
  let s = `<svg class="illus wide" viewBox="0 0 360 352" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="As doze casas como áreas da vida">
  <rect x="0" y="0" width="360" height="${cy}" fill="#dceefa" rx="12"/><rect x="0" y="${cy}" width="360" height="${352 - cy}" fill="#e8dcc0" rx="12"/>
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="#fffaf0" stroke="#b08a3e" stroke-width="2.5"/>`;
  const fills = ['#fff3dd', '#fdf8ee'];
  for (let n = 1; n <= 12; n++) {
    const a0 = (n - 1) * 30, a1 = n * 30; const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R);
    s += `<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fills[n % 2]}" stroke="#d9ccb0" stroke-width="1.5"/>`;
  }
  for (let n = 1; n <= 12; n++) { const mid = (n - 1) * 30 + 15; const [ix, iy] = pt(mid, 98), [nx, ny] = pt(mid, 136);
    s += `<g transform="translate(${ix.toFixed(1)},${iy.toFixed(1)}) scale(1.1)">${HOUSE_ICON[n]}</g><text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Georgia, serif" font-size="17" font-weight="700" fill="#7a5c22">${n}</text>`; }
  s += `<line x1="12" y1="${cy}" x2="348" y2="${cy}" stroke="#1a2740" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="40" fill="#fffaf0" stroke="#b08a3e" stroke-width="2"/><text x="${cx}" y="${cy - 6}" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="${INK}">as 12</text><text x="${cx}" y="${cy + 12}" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="${INK}">áreas da vida</text>
  <circle cx="22" cy="${cy - 14}" r="10" fill="#ffd65a" stroke="#d08a1f" stroke-width="2"/><text x="14" y="${cy + 20}" font-size="14" font-weight="700" fill="#1a2740">AC</text><text x="318" y="${cy + 20}" font-size="14" font-weight="700" fill="#1a2740">DC</text>
  <text x="${cx}" y="14" text-anchor="middle" font-size="12" fill="#1a2740">↑ céu (acima do horizonte)</text><text x="${cx}" y="346" text-anchor="middle" font-size="12" fill="#1a2740">↓ abaixo do horizonte</text></svg>`;
  return s;
}

// ===================================================================== ASPECTOS
const ball = (x, y, r, c, mood = 'feliz') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${st()}/>${face(x, y, r, mood)}`;
const ASPECT_ART = {
  conjuncao: () => `<circle cx="100" cy="100" r="62" fill="#fff6d6" opacity=".7"/>${ball(82, 104, 28, '#ffd65a')}${ball(120, 98, 28, '#f2b8c6')}<path d="M100 60 C 100 52 90 50 88 56 C 86 50 76 52 76 60 C 76 68 88 74 88 76 C 88 74 100 68 100 60 Z" fill="#e64b6b" transform="translate(12,-14)"/>`,
  oposicao: () => `<polygon points="100,118 84,150 116,150" fill="#8a5a33" ${st()}/><rect x="22" y="110" width="156" height="10" rx="5" fill="#c9905a" ${st(2.5)}/>${ball(40, 88, 22, '#ffd65a', 'neutro')}${ball(160, 88, 22, '#9fc6e8', 'neutro')}
    <path d="M66 70 L88 70 M134 70 L112 70" ${st(3)}/><polygon points="92,70 84,64 84,76" fill="${INK}"/><polygon points="108,70 116,64 116,76" fill="${INK}"/>`,
  trigono: () => `<path d="M100 44 L48 140 L152 140 Z" fill="none" stroke="#4caf6a" stroke-width="5" stroke-dasharray="1 0"/><path d="M62 92 Q72 80 82 84 M138 92 Q128 80 118 84 M80 150 Q100 160 120 150" fill="none" stroke="#2f7a4f" stroke-width="3" stroke-linecap="round"/>
    ${ball(100, 44, 22, '#ffd65a')}${ball(48, 140, 22, '#f2b8c6')}${ball(152, 140, 22, '#9fc6e8')}`,
  quadratura: () => `<path d="M40 150 L92 98" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M40 150 L92 98" stroke="#e0744a" stroke-width="7" stroke-linecap="round"/><path d="M160 150 L108 98" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M160 150 L108 98" stroke="#5d86b8" stroke-width="7" stroke-linecap="round"/>
    <polygon points="100,70 92,92 104,88 98,112 112,82 100,86 108,70" fill="#ffd84d" ${st(2)}/>${ball(40, 150, 20, '#ffd65a', 'preocupado')}${ball(160, 150, 20, '#9fc6e8', 'preocupado')}`,
  sextil: () => `<path d="M40 140 Q100 50 160 140" fill="none" stroke="#8a5a33" stroke-width="10"/><path d="M40 140 Q100 50 160 140" fill="none" stroke="#e2bd62" stroke-width="5"/><path d="M64 112 L64 132 M82 96 L82 120 M100 92 L100 116 M118 96 L118 120 M136 112 L136 132" stroke="#8a5a33" stroke-width="3"/>
    <path d="M0 150 Q50 140 100 150 T200 150 L200 200 L0 200 Z" fill="#4f9bd6"/>${ball(34, 128, 20, '#ffd65a')}${ball(166, 128, 20, '#f2b8c6')}`,
  quincuncio: () => `<path d="M30 70 L80 70 L80 88 C 94 82 94 108 80 102 L80 130 L30 130 Z" fill="#9fc6e8" ${st()}/><path d="M118 82 L168 82 L168 142 L118 142 L118 120 C 132 126 132 100 118 106 Z" fill="#f2b8c6" ${st()}/>
    <text x="100" y="176" text-anchor="middle" font-size="30" font-weight="700" fill="${INK}">?</text>`,
  semissextil: () => `<rect x="34" y="70" width="60" height="60" rx="8" fill="#fff" ${st()}/><rect x="106" y="70" width="60" height="60" rx="8" fill="#fff" ${st()}/>${ball(64, 100, 18, '#ffd65a', 'neutro')}${ball(136, 100, 18, '#9fc6e8', 'neutro')}<text x="100" y="160" text-anchor="middle" font-size="13" fill="${INK}">vizinhos</text>`,
  semiquadratura: () => `${ball(70, 110, 22, '#ffd65a', 'preocupado')}${ball(130, 110, 22, '#9fc6e8', 'preocupado')}<polygon points="100,58 94,74 102,72 97,90 108,68 100,70 106,58" fill="#ffd84d" ${st(2)}/>`,
  sesquiquadratura: () => `${ball(56, 120, 22, '#ffd65a', 'preocupado')}${ball(144, 120, 22, '#9fc6e8', 'preocupado')}<path d="M80 80 L92 96 L104 78 L116 96 L128 80" fill="none" stroke="#e0744a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
};
const ASPECT_INFO = {
  conjuncao: ['juntos, lado a lado', 'Conjunção: dois planetas juntos, misturando as forças, como duas pessoas de braço dado.'],
  oposicao: ['frente a frente', 'Oposição: dois planetas em lados opostos, como uma gangorra. Pede equilíbrio.'],
  trigono: ['fluem com facilidade', 'Trígono: três pontos que conversam fácil, como um rio que corre sem pedras.'],
  quadratura: ['choque e esforço', 'Quadratura: duas forças que se cruzam e faíscam. Tensão que leva à ação.'],
  sextil: ['uma ponte, uma oportunidade', 'Sextil: uma ponte entre dois lados. A oportunidade existe, basta atravessar.'],
  quincuncio: ['peças que não encaixam', 'Quincúncio: peças que não se encaixam direito. Pede ajustes.'],
  semissextil: ['vizinhos', 'Semissextil: vizinhos de porta: próximos, mas diferentes.'],
  semiquadratura: ['pequena faísca', 'Semiquadratura: uma pequena irritação, um atrito leve.'],
  sesquiquadratura: ['tensão em zigue-zague', 'Sesquiquadratura: tensão que vai e volta, em zigue-zague.'],
};
export function aspectArt(id, name, withLabel = true) { const [sub] = ASPECT_INFO[id] || ['']; const bg = { trigono: 'verde', sextil: 'ar', quadratura: 'rosa', oposicao: 'neutro' }[id] || 'neutro'; return medal((ASPECT_ART[id] || ASPECT_ART.conjuncao)(), bg, withLabel ? name : '', withLabel ? sub : ''); }
export const aspectHook = (id) => (ASPECT_INFO[id] || ['', ''])[1];

// ===================================================================== CENAS EXPLICATIVAS
const T = (x, y, txt, size = 14, weight = 400, anchor = 'middle', fill = 'var(--ink, #1a2740)') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="-apple-system, Segoe UI, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${txt}</text>`;
const wide = (h, inner, label) => `<svg class="illus wide" viewBox="0 0 400 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;

/** O teatro do mapa: planeta = ator, signo = figurino, casa = cenário, aspecto = diálogo */
export function theaterArt() {
  return wide(290, `<rect x="20" y="20" width="360" height="200" rx="10" fill="#f6ecd2" stroke="#b08a3e" stroke-width="2"/>
  <rect x="70" y="40" width="260" height="110" fill="#dceefa"/><path d="M90 150 L90 100 L130 72 L170 100 L170 150 Z" fill="#f6e3c0" stroke="${INK}" stroke-width="2"/><rect x="118" y="116" width="22" height="34" fill="#8a5a33"/>
  <circle cx="290" cy="70" r="16" fill="#ffd65a"/>
  <rect x="20" y="150" width="360" height="70" fill="#a8764a"/><path d="M20 20 L90 20 Q72 120 96 220 L20 220 Z" fill="#a3302f" stroke="${INK}" stroke-width="2"/><path d="M380 20 L310 20 Q328 120 304 220 L380 220 Z" fill="#a3302f" stroke="${INK}" stroke-width="2"/>
  <rect x="20" y="14" width="360" height="18" rx="4" fill="#7d1f1f"/>
  <path d="M168 196 L176 150 L208 150 L216 196 Z" fill="#e0744a" stroke="${INK}" stroke-width="2.5"/>${ball(192, 132, 20, '#ffd65a')}
  <path d="M244 196 L252 150 L284 150 L292 196 Z" fill="#5d86b8" stroke="${INK}" stroke-width="2.5"/>${ball(268, 132, 20, '#f2b8c6')}
  <path d="M206 92 Q230 74 252 92" fill="none" stroke="${INK}" stroke-width="2"/><rect x="198" y="62" width="64" height="28" rx="12" fill="#fff" stroke="${INK}" stroke-width="2"/>${T(230, 81, '♥ ♪ ?', 14, 700)}
  ${T(110, 248, '<tspan font-weight="700">PLANETA</tspan> = ator', 16)}${T(290, 248, '<tspan font-weight="700">SIGNO</tspan> = roupa', 16)}
  ${T(110, 276, '<tspan font-weight="700">CASA</tspan> = cenário', 16)}${T(290, 276, '<tspan font-weight="700">ASPECTO</tspan> = diálogo', 16)}`, 'O teatro do mapa');
}

/** As quatro estações e os pontos cardinais do zodíaco */
export function seasonsArt() {
  const tree = (x, kind) => {
    let crown = '';
    if (kind === 'prim') crown = `<circle cx="${x}" cy="74" r="30" fill="#7cc46a" stroke="${INK}" stroke-width="2.5"/>${[[-14, -8], [10, -14], [14, 8], [-8, 12], [0, -2]].map(([a, b]) => `<circle cx="${x + a}" cy="${74 + b}" r="4.5" fill="#f5a3c0"/>`).join('')}`;
    if (kind === 'ver') crown = `<circle cx="${x}" cy="74" r="32" fill="#3f8f3a" stroke="${INK}" stroke-width="2.5"/><circle cx="${x + 30}" cy="34" r="12" fill="#ffd65a"/>`;
    if (kind === 'out') crown = `<circle cx="${x}" cy="74" r="28" fill="#e08a3a" stroke="${INK}" stroke-width="2.5"/>${[[-30, 40], [22, 30], [36, 50]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${74 + b}" rx="5" ry="3" fill="#c9603a"/>`).join('')}`;
    if (kind === 'inv') crown = `<path d="M${x} 100 L${x} 60 M${x} 76 L${x - 18} 56 M${x} 70 L${x + 18} 50 M${x} 86 L${x + 16} 72" stroke="#6b4a2e" stroke-width="4" stroke-linecap="round"/>${[[-22, -30], [14, -36], [-30, 0], [26, -6], [0, -44]].map(([a, b]) => `<circle cx="${x + a}" cy="${74 + b}" r="3" fill="#fff" stroke="#9cc4e2"/>`).join('')}`;
    return `<rect x="${x - 5}" y="96" width="10" height="34" fill="#8a5a33"/>${crown}`;
  };
  const cols = [[52, 'prim', 'Áries 0°', 'equinócio de março', '#eaf6df'], [148, 'ver', 'Câncer 0°', 'solstício de junho', '#fff3cf'], [244, 'out', 'Libra 0°', 'equinócio de setembro', '#fbe3cc'], [340, 'inv', 'Capricórnio 0°', 'solstício de dezembro', '#e6f0fa']];
  return wide(230, cols.map(([x, k, s, e, bg]) => `<rect x="${x - 46}" y="8" width="92" height="150" rx="10" fill="${bg}" stroke="#d9ccb0"/>${tree(x, k)}<rect x="${x - 46}" y="128" width="92" height="30" fill="#c9b48a" opacity=".5"/>
    ${T(x, 180, s, 14, 700)}${T(x, 198, e.split(' ')[0], 12)}${T(x, 213, e.split(' ').slice(1).join(' '), 12)}`).join(''), 'As quatro estações');
}

/** Retrogradação explicada com carros na estrada */
export function retroCarsArt() {
  const car = (x, y, c, label) => `<rect x="${x - 34}" y="${y - 14}" width="68" height="22" rx="8" fill="${c}" stroke="${INK}" stroke-width="2.5"/><path d="M${x - 20} ${y - 14} L${x - 12} ${y - 28} L${x + 14} ${y - 28} L${x + 22} ${y - 14} Z" fill="#dceefa" stroke="${INK}" stroke-width="2.5"/><circle cx="${x - 18}" cy="${y + 9}" r="7" fill="#333" /><circle cx="${x + 18}" cy="${y + 9}" r="7" fill="#333"/>${T(x, y + 34, label, 14, 700, 'middle', '#fff')}`;
  return wide(210, `<rect x="0" y="30" width="400" height="175" fill="#7b8196" rx="8"/><path d="M0 110 L400 110" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"/>
  ${car(110, 150, '#5d86b8', 'Terra (rápida)')}${car(230, 82, '#d0573a', 'Marte (lento)')}
  <path d="M150 140 L196 96" stroke="#ffd84d" stroke-width="3" stroke-dasharray="6 5"/>
  ${T(392, 22, 'os dois andam para a frente →', 13, 700, 'end')}`, 'Retrogradação: ultrapassagem na estrada');
}

/** Ascendente: o signo que nasce no horizonte leste */
export function ascendantArt() {
  return wide(200, `<defs><linearGradient id="skyA" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5c8fd1"/><stop offset="1" stop-color="#ffd2a1"/></linearGradient></defs>
  <rect x="0" y="0" width="400" height="160" fill="url(#skyA)" rx="10"/><rect x="0" y="160" width="400" height="40" fill="#6b8a3e"/>
  <path d="M0 160 Q100 140 200 160 T400 160" fill="#7da04a"/>
  <path d="M40 160 A170 120 0 0 1 380 160" fill="none" stroke="#fff" stroke-width="16" opacity=".5"/>
  ${['♈︎', '♉︎', '♊︎', '♋︎', '♌︎'].map((g, i) => { const a = Math.PI - i * .5 - .25; const x = 210 + 170 * Math.cos(a), y = 160 - 120 * Math.sin(a); return `<text x="${x.toFixed(0)}" y="${(y + 5).toFixed(0)}" text-anchor="middle" font-size="17" fill="#1a2740" font-family="Apple Symbols, Segoe UI Symbol, sans-serif">${g}</text>`; }).join('')}
  <circle cx="58" cy="160" r="24" fill="#ffd65a" stroke="#d08a1f" stroke-width="2.5"/><rect x="0" y="160" width="120" height="40" fill="#6b8a3e"/>
  <circle cx="300" cy="158" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M292 190 L300 166 L308 190" fill="none" stroke="${INK}" stroke-width="3"/>
  <path d="M100 96 L72 130" stroke="#1a2740" stroke-width="3"/><polygon points="66,138 70,124 80,132" fill="#1a2740"/>${T(150, 90, 'Ascendente', 17, 700, 'middle', '#1a2740')}
  ${T(20, 152, 'LESTE', 12, 700, 'start', '#1a2740')}${T(380, 152, 'OESTE', 12, 700, 'end', '#1a2740')}
`, 'Ascendente: o signo no horizonte leste');
}

/** Dignidades: em casa, convidado de honra, longe de casa, em baixa */
export function dignityArt() {
  const box = (x, bg, title, sub, inner) => `<rect x="${x}" y="8" width="94" height="160" rx="10" fill="${bg}" stroke="#d9ccb0"/>${inner}${T(x + 47, 190, title, 14, 700)}${T(x + 47, 207, sub, 11)}`;
  const house = (x) => `<path d="M${x + 12} 84 L${x + 47} 52 L${x + 82} 84" fill="#c9503a" stroke="${INK}" stroke-width="2.5"/><rect x="${x + 18}" y="82" width="58" height="70" fill="#f6e3c0" stroke="${INK}" stroke-width="2.5"/>`;
  return wide(220, [
    box(6, '#eaf6df', 'Domicílio', 'em casa', `${house(6)}${ball(53, 124, 18, '#ffd65a', 'feliz')}`),
    box(106, '#fff3cf', 'Exaltação', 'hóspede de honra', `<rect x="128" y="130" width="50" height="22" fill="#d9ccb0" stroke="${INK}" stroke-width="2"/>${ball(153, 106, 20, '#ffd65a', 'feliz')}<path d="M139 84 L143 70 L149 78 L153 66 L157 78 L163 70 L167 84 Z" fill="#f2c94c" stroke="${INK}" stroke-width="2"/>${star(124, 46, 6, '#e2bd62')}${star(184, 56, 5, '#e2bd62')}`),
    box(206, '#fbe3cc', 'Detrimento', 'longe de casa', `<path d="M262 60 L282 44 L302 60 L302 92 L262 92 Z" fill="#e8dcc0" stroke="${INK}" stroke-width="2"/>${ball(240, 124, 18, '#ffd65a', 'preocupado')}<rect x="258" y="124" width="22" height="18" rx="3" fill="#8a5a33" stroke="${INK}" stroke-width="2"/><path d="M264 124 L264 119 L274 119 L274 124" fill="none" stroke="${INK}" stroke-width="2"/>`),
    box(306, '#e6f0fa', 'Queda', 'sem força', `<ellipse cx="353" cy="140" rx="38" ry="12" fill="#5b4632"/>${ball(353, 126, 18, '#ffd65a', 'triste')}<path d="M353 56 L353 92" stroke="#a33d3d" stroke-width="4"/><polygon points="353,102 345,88 361,88" fill="#a33d3d"/>`),
  ].join(''), 'Dignidades: quatro situações');
}

/** Regente e dispositor: o dono da casa recebe o hóspede */
export function hostGuestArt() {
  return wide(230, `<path d="M70 110 L160 40 L250 110" fill="#c9503a" stroke="${INK}" stroke-width="3"/><rect x="86" y="106" width="148" height="86" fill="#f6e3c0" stroke="${INK}" stroke-width="3"/><rect x="146" y="140" width="30" height="52" fill="#8a5a33" stroke="${INK}" stroke-width="2"/>
  ${T(160, 98, 'signo de Leão', 13, 700)}
  ${ball(120, 160, 20, '#ffd65a', 'feliz')}${T(120, 214, 'Sol: o dono', 13, 700)}
  ${ball(300, 160, 20, '#d0573a', 'neutro')}<rect x="322" y="162" width="22" height="18" rx="3" fill="#8a5a33" stroke="${INK}" stroke-width="2"/>${T(310, 214, 'Marte: o hóspede', 13, 700)}
  <path d="M276 150 L240 150" stroke="${INK}" stroke-width="3"/><polygon points="232,150 244,143 244,157" fill="${INK}"/>
  ${T(330, 50, 'Marte em Leão:', 13, 700)}${T(330, 68, 'Marte está na casa', 12)}${T(330, 84, 'do Sol. O Sol é o', 12)}${T(330, 100, 'dispositor de Marte.', 12, 700)}`, 'Regente e dispositor: dono da casa e hóspede');
}

/** Graus: o zodíaco como relógio de 360° */
export function clockArt() {
  const cx = 110, cy = 115, R = 92; let s = '';
  for (let i = 0; i < 12; i++) { const a = (i * 30) * Math.PI / 180; const x1 = cx - R * Math.cos(a), y1 = cy + R * Math.sin(a); s += `<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#d9ccb0" stroke-width="1.5"/>`; const am = (i * 30 + 15) * Math.PI / 180; s += `<text x="${(cx - 70 * Math.cos(am)).toFixed(1)}" y="${(cy + 70 * Math.sin(am) + 5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#7a5c22">${30}°</text>`; }
  return wide(235, `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fffaf0" stroke="#b08a3e" stroke-width="3"/>${s}<circle cx="${cx}" cy="${cy}" r="6" fill="#b08a3e"/>
  <rect x="220" y="30" width="170" height="170" rx="12" fill="#fff6e2" stroke="#d9ccb0"/>
  ${T(305, 62, 'Uma pizza de 12 fatias', 15, 700)}${T(305, 88, 'O círculo tem 360°.', 13)}${T(305, 110, '12 signos → cada um', 13)}${T(305, 128, 'é uma fatia de 30°.', 13, 700)}${T(305, 156, '360 ÷ 12 = 30', 16, 700, 'middle', '#7a5c22')}${T(305, 182, 'Áries 0°, Touro 30°…', 12)}`, 'O círculo de 360° em 12 fatias');
}

/** História: da tábua de argila ao computador */
export function historyArt() {
  const step = (x, title, sub, inner) => `<rect x="${x}" y="10" width="90" height="120" rx="10" fill="#fff6e2" stroke="#d9ccb0"/>${inner}${T(x + 45, 150, title, 13, 700)}${T(x + 45, 166, sub, 11)}`;
  return wide(180, [
    step(6, 'Babilônia', 'tábuas de argila', `<rect x="26" y="30" width="50" height="76" rx="8" fill="#c9905a" stroke="${INK}" stroke-width="2"/>${[44, 56, 68, 80, 92].map(y => `<path d="M34 ${y} l6 0 l-3 6 Z M46 ${y} l6 0 l-3 6 Z M58 ${y} l6 0 l-3 6 Z" fill="${INK}"/>`).join('')}`),
    step(104, 'Grécia', 'o zodíaco e as casas', `<rect x="124" y="36" width="50" height="10" fill="#f4ecd6" stroke="${INK}" stroke-width="2"/>${[130, 146, 162].map(x => `<rect x="${x}" y="46" width="8" height="50" fill="#f4ecd6" stroke="${INK}" stroke-width="2"/>`).join('')}<rect x="120" y="96" width="58" height="10" fill="#f4ecd6" stroke="${INK}" stroke-width="2"/>${star(149, 24, 6, '#e2bd62')}`),
    step(202, 'Idade Média', 'livros e tradução', `<path d="M247 50 Q232 40 218 46 L218 100 Q232 94 247 104 Q262 94 276 100 L276 46 Q262 40 247 50 Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M247 50 L247 104" stroke="${INK}" stroke-width="2"/>`),
    step(300, 'Hoje', 'cálculo no computador', `<rect x="318" y="40" width="54" height="40" rx="4" fill="#1d3156" stroke="${INK}" stroke-width="2"/><circle cx="345" cy="60" r="13" fill="none" stroke="#e2bd62" stroke-width="2"/><rect x="312" y="80" width="66" height="8" rx="3" fill="#d9ccb0" stroke="${INK}" stroke-width="2"/>`),
  ].join(''), 'Linha do tempo da astrologia');
}

/** Céu como cúpula: a esfera celeste vista por quem está no chão */
export function skyDomeArt() {
  return wide(220, `<rect x="0" y="0" width="400" height="220" rx="10" fill="#0f1c33"/>${[[40, 30], [90, 60], [150, 24], [230, 44], [300, 28], [360, 64], [60, 110], [340, 120], [200, 80], [120, 100], [280, 96]].map(([x, y], i) => star(x, y, i % 3 ? 3 : 5)).join('')}
  <path d="M30 170 A170 140 0 0 1 370 170" fill="none" stroke="#e2bd62" stroke-width="3" stroke-dasharray="8 6"/>${T(200, 46, 'caminho do Sol no céu = eclíptica', 13, 700, 'middle', '#e2bd62')}
  <rect x="0" y="170" width="400" height="50" fill="#2f4a2a"/><circle cx="200" cy="160" r="8" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><path d="M192 190 L200 168 L208 190" fill="none" stroke="#fbf3df" stroke-width="3"/>
  ${T(200, 208, 'Para quem olha do chão, o céu parece uma grande cúpula girando.', 13, 400, 'middle', '#fbf3df')}`, 'A cúpula do céu');
}

/** Os 4 ângulos como os pontos de um relógio de sol */
export function anglesArt() {
  return wide(250, `<circle cx="200" cy="120" r="96" fill="#fffaf0" stroke="#b08a3e" stroke-width="3"/><line x1="96" y1="120" x2="304" y2="120" stroke="#1a2740" stroke-width="3"/><line x1="200" y1="16" x2="200" y2="224" stroke="#1a2740" stroke-width="3"/>
  <circle cx="96" cy="120" r="14" fill="#ffd65a" stroke="#d08a1f" stroke-width="2"/><circle cx="200" cy="24" r="14" fill="#ffd65a" stroke="#d08a1f" stroke-width="2"/><circle cx="304" cy="120" r="14" fill="#f2a65a" stroke="#d08a1f" stroke-width="2"/><circle cx="200" cy="216" r="12" fill="#c9c3e6" stroke="#7b8196" stroke-width="2"/>
  ${T(60, 116, 'AC', 18, 700)}${T(60, 136, 'nascer do Sol', 11)}${T(340, 116, 'DC', 18, 700)}${T(340, 136, 'pôr do Sol', 11)}${T(240, 30, 'MC', 18, 700, 'start')}${T(240, 48, 'meio-dia (topo)', 11, 400, 'start')}${T(240, 214, 'IC', 18, 700, 'start')}${T(240, 232, 'meia-noite (fundo)', 11, 400, 'start')}`, 'Os quatro ângulos');
}

/** Orbe: a "zona de alcance" de um aspecto, como a luz de uma lanterna */
export function orbArt() {
  return wide(210, `<rect x="0" y="0" width="400" height="210" rx="10" fill="#1d3156"/><path d="M70 110 L330 40 L330 180 Z" fill="#ffe9a8" opacity=".35"/>${ball(70, 110, 24, '#ffd65a')}
  ${ball(300, 110, 16, '#9fc6e8', 'feliz')}${ball(340, 196, 14, '#c9c3e6', 'neutro')}<path d="M330 40 L330 180" stroke="#ffe9a8" stroke-width="2" stroke-dasharray="5 4"/>
  ${T(220, 30, 'dentro do orbe: o aspecto vale', 13, 700, 'middle', '#ffe9a8')}${T(250, 204, 'fora do orbe: não conta', 12, 400, 'middle', '#fbf3df')}`, 'Orbe como facho de lanterna');
}
