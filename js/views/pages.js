// =====================================================================
// Telas do aplicativo
// =====================================================================
import { MODULES, M, findQuestion, lessonIndex } from '../content/index.js';
import { GLOSSARY } from '../data/glossary.js';
import { REFS, SCHOOL } from '../data/library.js';
import { LABS, mountLabs } from '../diagrams/labs.js';
import { zodiacWheel } from '../diagrams/svg.js';
import { generate, mixed, regenerate } from '../exercises/generators.js';
import { pictureFor } from '../content/pictures.js';
import { signArt, planetArt, elementArt, modalityArt, houseArt, aspectArt, signHook, planetHook, elementHook, modalityHook, aspectHook, HOUSE_WORDS } from '../diagrams/illus.js';
import { SIGNS, PLANETS, ASPECTS, ELEMENTS, MODALITIES } from '../data/astro.js';
import { runQuiz } from './quiz.js';
import { VIDEOS, videosDo } from '../content/videos.js';
import { esc, figure, shuffle, toast, download, $ } from '../core/util.js';
import * as store from '../core/store.js';

const app = () => document.getElementById('app');
const lessonsDone = (m) => m.lessons.filter(l => store.lessonDone(m.id, l.id)).length;
const modulePct = (m) => Math.round(100 * lessonsDone(m) / m.lessons.length);
const totalPct = () => { const all = MODULES.reduce((a, m) => a + m.lessons.length, 0); const done = MODULES.reduce((a, m) => a + lessonsDone(m), 0); return Math.round(100 * done / all); };
const crown = (m) => { const c = store.get().modules[m.id]?.crown || 0; return c ? '👑'.repeat(Math.min(c, 3)) : ''; };

// ----------------------------------------------------------------- Conquistas
const BADGES = [
  ['primeira-aula', 'Primeiro passo — concluir uma aula', s => Object.keys(s.lessons).length >= 1],
  ['dez-aulas', 'Estudante dedicada — 10 aulas', s => Object.keys(s.lessons).length >= 10],
  ['primeira-coroa', 'Primeira coroa — passar numa avaliação final', s => Object.values(s.modules).some(m => m.crown)],
  ['seis-coroas', 'Meio caminho — 6 módulos coroados', s => Object.values(s.modules).filter(m => m.crown).length >= 6],
  ['atlas-completo', 'Atlas completo — 12 módulos coroados', s => Object.values(s.modules).filter(m => m.crown).length >= 12],
  ['xp-100', '100 XP', s => s.xp >= 100], ['xp-1000', '1000 XP', s => s.xp >= 1000],
  ['sequencia-3', 'Constância — 3 dias seguidos', s => s.streak.best >= 3], ['sequencia-7', 'Uma semana de estudos', s => s.streak.best >= 7],
  ['perfeita', 'Precisão — 100% em um exercício', s => s.quizzes.some(q => q.correct === q.total && q.total >= 5)],
];
export function checkBadges() { const s = store.get(); const out = []; for (const [id, label, test] of BADGES) if (test(s) && store.award(id)) out.push(label.split(' — ')[0]); return out; }

// ----------------------------------------------------------------- Início
export function home() {
  const s = store.get(); const due = store.dueReviews().length; const lv = store.level(); const [lo, hi] = store.levelRange(lv);
  const next = nextLesson();
  app().innerHTML = `<section class="hero fade-in">${zodiacWheel({ ticks: false }).replace('<svg', '<svg class="deco"')}
    <div class="eyebrow" style="color:#c9a45c">Curso particular de astrologia técnica</div><h1>ATLAS ASTROLÓGICO</h1>
    <p>Da geometria do céu à interpretação: estrutura primeiro, símbolo depois. Doze módulos com diagramas interativos, exercícios e avaliações — tudo salvo neste aparelho.</p>
    <div class="row" style="margin-top:1rem">${next ? `<a class="btn gold" href="#/a/${next.m.id}/${next.l.id}">▶ ${s.last ? 'Continuar estudando' : 'Começar o curso'}</a>` : ''}
    <a class="btn ghost" style="color:#efe3c6" href="#/pratica">⚡ Prática rápida</a></div>
    ${s.last ? `<p class="small" style="color:#bfb59c;margin-top:.8rem">Último estudo: <a href="${s.last.hash}" style="color:#e0c381">${esc(s.last.title)}</a></p>` : ''}</section>
    <div class="grid grid-3" style="margin-top:1rem">
      <div class="card stat"><b>${totalPct()}%</b><span>progresso geral</span><div class="progress" style="margin-top:.5rem"><i style="width:${totalPct()}%"></i></div></div>
      <div class="card stat"><b>Nível ${lv}</b><span>${s.xp} XP · faltam ${hi - s.xp}</span><div class="progress" style="margin-top:.5rem"><i style="width:${Math.round(100 * (s.xp - lo) / (hi - lo))}%"></i></div></div>
      <div class="card stat"><b>🔥 ${store.currentStreak()}</b><span>dias seguidos · meta diária ${Math.min(s.daily.day === store.today() ? s.daily.xp : 0, s.daily.goal)}/${s.daily.goal} XP</span></div>
      <a class="card stat" href="#/revisao" style="text-decoration:none;color:inherit"><b>${due}</b><span>revisões pendentes</span></a>
    </div>
    <a class="card pics-banner video-banner" href="#/videos"><span class="vb-play">▶</span><span><b>🎬 Vídeos com a Professora</b><small>${VIDEOS.length} aulas em vídeo, com figuras e narração.</small></span></a>
    <a class="card pics-banner" href="#/cartoes">${signArt('leao', false)}${planetArt('sol', false)}${elementArt('agua', false)}<span><b>🖼 Cartões ilustrados</b><small>Aprenda pelas figuras: signos, planetas, elementos, casas e aspectos.</small></span></a>
    <h2>Módulos</h2>${moduleGrid()}
    <div class="grid grid-3" style="margin-top:1.5rem">
      <a class="card module-card" href="#/laboratorios"><span class="num">FERRAMENTAS</span><h3>◎ Laboratórios</h3><p>Zodíaco, aspectos, dignidades, casas, dispositores, configurações e leitura do mapa.</p></a>
      <a class="card module-card" href="#/glossario"><span class="num">CONSULTA</span><h3>Ⓖ Glossário</h3><p>${GLOSSARY.length} termos técnicos pesquisáveis.</p></a>
      <a class="card module-card" href="#/biblioteca"><span class="num">REFERÊNCIAS</span><h3>📚 Biblioteca</h3><p>Obras clássicas e modernas por módulo.</p></a>
      <a class="card module-card" href="#/instalar"><span class="num">IPAD</span><h3>⤓ Instalar e usar offline</h3><p>Como adicionar à tela inicial.</p></a>
    </div>`;
}
function nextLesson() {
  const s = store.get();
  if (s.last?.hash) { const m = s.last.hash.match(/^#\/a\/(m\d+)\/(l\d+)/); if (m && M[m[1]]) { const mod = M[m[1]]; const i = lessonIndex(mod, m[2]);
    if (i >= 0 && !store.lessonDone(mod.id, m[2])) return { m: mod, l: mod.lessons[i] };
    const rest = mod.lessons.find(l => !store.lessonDone(mod.id, l.id)); if (rest) return { m: mod, l: rest }; } }
  for (const m of MODULES) for (const l of m.lessons) if (!store.lessonDone(m.id, l.id)) return { m, l };
  return null;
}
function moduleGrid() {
  return `<div class="grid grid-2">${MODULES.map(m => { const pct = modulePct(m); return `<a class="card module-card fade-in" href="#/m/${m.id}">
    <span class="crown">${crown(m)}</span><span class="num">MÓDULO ${m.n} · ${m.lessons.length} AULAS</span>
    <h3><span class="g">${m.glyph}</span> ${m.title}</h3><p>${m.intro.split('. ')[0]}.</p>
    <div class="row"><div class="progress" style="flex:1"><i style="width:${pct}%"></i></div><small>${pct}%</small></div></a>`; }).join('')}</div>`;
}
export function modules() { app().innerHTML = `<h1>Módulos</h1><p class="lead">Sequência recomendada, do fundamento à interpretação. Você pode estudar em qualquer ordem.</p>${moduleGrid()}`; }

// ----------------------------------------------------------------- Módulo (trilha)

// ----------------------------------------------------------------- Vídeos
const videoCard = (v) => `<figure class="video-card"><video controls preload="none" playsinline poster="${v.capa}" src="${v.arquivo}"></video><figcaption><b>${v.titulo}</b><small>${v.duracao}</small></figcaption></figure>`;
export function videos() {
  const porMod = MODULES.map(m => [m, videosDo(m.id)]).filter(([, l]) => l.length);
  app().innerHTML = `<h1>🎬 Vídeos com a Professora</h1><p class="lead">Aulas curtas, com figuras e narração. Para assistir, o iPad precisa estar conectado à internet.</p>
    ${porMod.map(([m, l]) => `<h2><a href="#/m/${m.id}" style="text-decoration:none">Módulo ${m.n} · ${m.title}</a></h2><div class="video-grid">${l.map(videoCard).join('')}</div>`).join('')}`;
}

export function moduleView(mid) {
  const m = M[mid]; if (!m) return notFound();
  store.startModule(mid);
  const firstOpen = m.lessons.findIndex(l => !store.lessonDone(mid, l.id));
  const st = store.get().modules[mid] || {};
  app().innerHTML = `<div class="eyebrow">Módulo ${m.n}</div><h1><span class="g">${m.glyph}</span> ${m.title} ${crown(m)}</h1>
    <p class="lead">${m.intro}</p>
    <div class="card"><b>Objetivos de aprendizagem</b><ul class="learn">${m.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
    <div class="row"><div class="progress" style="flex:1"><i style="width:${modulePct(m)}%"></i></div><small>${lessonsDone(m)}/${m.lessons.length} aulas · melhor avaliação ${st.best || 0}%</small></div>
    <div class="row" style="margin-top:.8rem"><a class="btn primary" href="#/a/${mid}/${m.lessons[Math.max(0, firstOpen)].id}">▶ ${firstOpen > 0 ? 'Continuar' : 'Começar'}</a>
    <a class="btn" href="#/prova/${mid}">👑 Avaliação final</a><a class="btn" href="#/treino/${mid}">⚡ Treino do módulo</a><a class="btn" href="#/imprimir/${mid}">🖨 Imprimir módulo</a></div></div>
    ${videosDo(mid).length ? `<div class="card"><b>🎬 Vídeo da aula</b><div class="video-grid">${videosDo(mid).map(videoCard).join('')}</div></div>` : ''}
    <div class="path">${m.lessons.map((l, i) => { const done = store.lessonDone(mid, l.id); const cur = i === firstOpen;
      return `<a class="path-node ${done ? 'done' : ''} ${cur ? 'current' : ''}" href="#/a/${mid}/${l.id}"><span class="path-dot">${done ? '✓' : i + 1}</span><span class="path-label"><b>${l.title}</b><small>${l.lab ? 'Laboratório interativo' : (l.quiz?.length ? `${l.quiz.length} exercício(s)` : 'Leitura')}</small></span></a>`; }).join('')}
      <a class="path-node exam ${st.crown ? 'done' : ''}" href="#/prova/${mid}"><span class="path-dot">👑</span><span class="path-label"><b>Avaliação final</b><small>12 questões · 3 vidas · 80% para a coroa</small></span></a></div>`;
}

// ----------------------------------------------------------------- Aula
function section(n, title, html, stage) {
  if (!html) return '';
  return `<section class="section" id="s${n}"><h2><span class="n">${n}</span>${title}${stage ? ` <span class="stage ${stage}">${stage === 'a' ? 'Etapa A · técnica' : 'Etapa B · simbólica'}</span>` : ''}</h2>${html}</section>`;
}
function visuals(l, forPrint) {
  let h = (l.visual || []).map(v => v.html ? `<div class="fig-title eyebrow">${v.title}</div>${v.html()}${v.caption ? `<p class="small">${v.caption}</p>` : ''}` : figure({ title: v.title, svg: v.svg(), caption: v.caption, legend: v.legend })).join('');
  if (l.lab) h += forPrint ? `<p class="note"><b>Laboratório interativo:</b> ${LABS[l.lab].title} — disponível no aplicativo.</p>` : `<div data-lab="${l.lab}"></div>`;
  return h;
}
export function lessonBody(m, l, forPrint = false) {
  const arr = (x) => Array.isArray(x) ? `<ul class="learn">${x.map(i => `<li>${i}</li>`).join('')}</ul>` : x;
  const pic = pictureFor(m.id, l.id);
  return [
    pic ? `<section class="section memory" id="s0"><h2><span class="n">✦</span>Imagem para lembrar</h2>${pic.art ? `<div class="memory-art">${pic.art()}</div>` : ''}<p class="memory-hook">${pic.hook}</p></section>` : '',
    section(1, 'O que você vai aprender', arr(l.learn)),
    section(2, 'Definição técnica', l.def && `<div class="def">${l.def}</div>`, 'a'),
    section(3, 'Explicação detalhada', l.body),
    section(4, 'Representação visual', visuals(l, forPrint)),
    section(5, 'Exemplo', l.example && `<div class="note"><b>Exemplo.</b> ${l.example}</div>`),
    section(6, 'Comparação com conceitos semelhantes', l.compare),
    section(7, 'Aplicação no mapa natal', l.chart && `<p>${l.chart}</p>`),
    section(8, 'Interpretação simbólica', l.symbolic && `<div class="symbolic">${l.symbolic.startsWith('<') ? l.symbolic : `<p>${l.symbolic}</p>`}</div>`, 'b'),
    forPrint ? section(9, 'Exercícios', l.quiz?.length && printExercises(l.quiz)) : section(9, 'Exercícios', l.quiz?.length ? `<p>${l.quiz.length} exercício(s) com explicação após cada resposta.</p><a class="btn gold" href="#/quiz/${m.id}/${l.id}">✎ Fazer exercício</a>` : ''),
    `<section class="section summary-box" id="s10"><h2><span class="n">10</span>Resumo técnico</h2><ul class="summary">${(l.summary || []).map(s => `<li>${s}</li>`).join('')}</ul></section>`,
  ].join('');
}
export function lesson(mid, lid) {
  const m = M[mid]; const i = m ? lessonIndex(m, lid) : -1; if (i < 0) return notFound();
  const l = m.lessons[i], prev = m.lessons[i - 1], next = m.lessons[i + 1];
  store.setLast(`#/a/${mid}/${lid}`, `Módulo ${m.n} · ${l.title.replace(/<[^>]+>/g, '')}`);
  const done = store.lessonDone(mid, lid);
  app().innerHTML = `<div class="lesson-head"><a class="eyebrow" href="#/m/${mid}" style="text-decoration:none">Módulo ${m.n} · ${m.title}</a>
    <h1>${l.title}</h1><small>Aula ${i + 1} de ${m.lessons.length}${done ? ' · <span class="chip ok">concluída</span>' : ''}</small></div>
    <nav class="lesson-nav no-print">${prev ? `<a class="btn small" href="#/a/${mid}/${prev.id}">‹ Voltar</a>` : `<a class="btn small" href="#/m/${mid}">‹ Módulo</a>`}
      <a class="btn small" href="#s4">◎ Ver diagrama</a>${l.quiz?.length ? `<a class="btn small" href="#/quiz/${mid}/${lid}">✎ Exercício</a>` : ''}
      <a class="btn small" href="#/glossario">Ⓖ Glossário</a><button class="btn small" id="print-l">🖨 Imprimir</button><span class="spacer"></span>
      ${next ? `<a class="btn small primary" href="#/a/${mid}/${next.id}">Avançar ›</a>` : `<a class="btn small primary" href="#/prova/${mid}">Avaliação ›</a>`}</nav>
    <article>${lessonBody(m, l)}</article>
    <div class="card no-print" style="margin-top:2rem;text-align:center"><p>${done ? 'Aula concluída. Revise quando quiser.' : 'Leu tudo? Marque a aula como concluída para ganhar XP.'}</p>
      <div class="row" style="justify-content:center">${!done ? `<button class="btn gold" id="done">✓ Concluir aula (+10 XP)</button>` : ''}${l.quiz?.length ? `<a class="btn" href="#/quiz/${mid}/${lid}">✎ Fazer exercício</a>` : ''}
      ${next ? `<a class="btn primary" href="#/a/${mid}/${next.id}">Próxima aula ›</a>` : `<a class="btn primary" href="#/prova/${mid}">👑 Avaliação final ›</a>`}</div></div>`;
  mountLabs(app());
  $('#print-l')?.addEventListener('click', () => window.print());
  $('#done')?.addEventListener('click', () => { store.markLesson(mid, lid); const b = checkBadges(); toast(b.length ? `🏅 ${b[0]}` : '+10 XP · aula concluída'); document.dispatchEvent(new CustomEvent('atlas:stats')); lesson(mid, lid); });
  app().querySelectorAll('a[href^="#s"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' }); }));
}

// ----------------------------------------------------------------- Exercícios
export function lessonQuiz(mid, lid) {
  const m = M[mid]; const l = m?.lessons.find(x => x.id === lid); if (!l) return notFound();
  const gen = () => [...l.quiz, ...generate(mid, Math.max(0, 5 - l.quiz.length))];
  runQuiz({ root: app(), id: `${mid}/${lid}`, title: l.title, questions: shuffle(gen()), moduleId: mid, hearts: 5, back: `#/a/${mid}/${lid}`, regen: () => shuffle(gen()),
    onFinish: (r) => { if (!r.failed && r.pct >= 60) store.markLesson(mid, lid); return checkBadges(); } });
}
export function exam(mid) {
  const m = M[mid]; if (!m) return notFound();
  const gen = () => { const authored = shuffle(m.lessons.flatMap(l => l.quiz || [])).slice(0, 8); return shuffle([...authored, ...generate(mid, 12 - authored.length)]); };
  runQuiz({ root: app(), id: `exam/${mid}`, questions: gen(), regen: gen, moduleId: mid, exam: true, hearts: 3, back: `#/m/${mid}`, onFinish: () => checkBadges() });
}
export function moduleDrill(mid) {
  const m = M[mid]; if (!m) return notFound();
  const gen = () => shuffle([...shuffle(m.lessons.flatMap(l => l.quiz || [])).slice(0, 4), ...generate(mid, 6)]);
  runQuiz({ root: app(), id: `drill/${mid}`, questions: gen(), regen: gen, moduleId: mid, hearts: 5, back: `#/m/${mid}`, onFinish: () => checkBadges() });
}
export function practice() {
  const done = MODULES.filter(m => lessonsDone(m) > 0);
  const gen = () => { const pool = (done.length ? done : MODULES.slice(0, 2)); const authored = shuffle(pool.flatMap(m => m.lessons.flatMap(l => l.quiz || []))).slice(0, 4);
    return shuffle([...authored, ...pool.flatMap(m => generate(m.id, 2)).slice(0, 6)]); };
  runQuiz({ root: app(), id: 'pratica', questions: gen(), regen: gen, hearts: 5, back: '#/', onFinish: () => checkBadges() });
}
export function review() {
  const due = store.dueReviews();
  if (!due.length) { app().innerHTML = `<div class="result"><div class="big">🌙</div><h1>Nenhuma revisão pendente</h1><p class="lead">Quando você errar uma questão, ela volta aqui em 1, 3, 7 e 16 dias até ser dominada.</p><a class="btn primary" href="#/pratica">⚡ Fazer prática rápida</a></div>`; return; }
  const qs = due.slice(0, 12).map(r => r.qid.startsWith('gen:') ? regenerate(r.qid, r.module) : findQuestion(r.qid)).filter(Boolean);
  runQuiz({ root: app(), id: 'revisao', questions: shuffle(qs), hearts: Infinity, back: '#/aprendizado', onFinish: () => checkBadges() });
}

// ----------------------------------------------------------------- Impressão
function printExercises(qs) {
  return qs.map((q, i) => `<div class="print-exercise"><b>${i + 1}.</b> ${q.q}${q.t === 'mc' ? `<ol type="a">${q.o.map(o => `<li>${esc(o)}</li>`).join('')}</ol>` : q.t === 'tf' ? ' (V / F)' : q.t === 'match' ? `<p>${q.pairs.map(p => esc(p[0])).join(' · ')} ⟷ ${shuffle(q.pairs.map(p => esc(p[1]))).join(' · ')}</p>` : ' ______'}</div>`).join('');
}
function answerKey(m) {
  let n = 0; return m.lessons.filter(l => l.quiz?.length).map(l => `<h3>${l.title}</h3><ol>${l.quiz.map(q => `<li>${q.t === 'mc' ? `<b>${esc(q.o[q.a])}</b>` : q.t === 'tf' ? `<b>${q.a ? 'Verdadeiro' : 'Falso'}</b>` : q.t === 'num' ? `<b>${q.a}${q.unit || ''}</b>` : q.pairs.map(p => `${esc(p[0])} → ${esc(p[1])}`).join('; ')} — ${q.e}</li>`).join('')}</ol>`).join('');
}
export function printModule(mid) {
  const m = M[mid]; if (!m) return notFound();
  app().innerHTML = `<div class="no-print card" style="margin-bottom:1.5rem"><h2 style="margin-top:0">🖨 Apostila do Módulo ${m.n}</h2>
    <p>Esta página reúne todas as aulas, diagramas, exercícios e o gabarito. No iPad: toque em <b>Imprimir</b>; na tela de impressão, use <b>Compartilhar → Salvar em Arquivos</b> para gerar um PDF, ou escolha uma impressora AirPrint.</p>
    <div class="row"><button class="btn gold" id="do-print">🖨 Imprimir / Salvar PDF</button><label><input type="checkbox" id="with-key" checked> Incluir gabarito</label><a class="btn" href="#/m/${mid}">‹ Voltar ao módulo</a></div></div>
    <div class="print-cover"><div class="eyebrow">Atlas Astrológico · apostila</div><h1>Módulo ${m.n}</h1><h2>${m.title}</h2><p>${m.intro}</p>
      <h3>Objetivos</h3><ul style="text-align:left;display:inline-block">${m.objectives.map(o => `<li>${o}</li>`).join('')}</ul></div>
    ${m.lessons.map((l, i) => `<div class="print-lesson"><div class="eyebrow">Módulo ${m.n} · Aula ${i + 1}</div><h1>${l.title}</h1>${lessonBody(m, l, true)}</div>`).join('')}
    <div class="print-answers" id="answers"><h1>Gabarito comentado</h1>${answerKey(m)}</div>`;
  $('#do-print').onclick = () => window.print();
  $('#with-key').onchange = (e) => { $('#answers').style.display = e.target.checked ? '' : 'none'; };
}

// ----------------------------------------------------------------- Laboratórios
export function labs() {
  app().innerHTML = `<h1>Laboratórios</h1><p class="lead">Ferramentas interativas para transformar conceitos abstratos em geometria visível.</p>
    <div class="grid grid-2">${Object.entries(LABS).map(([k, l]) => `<a class="card module-card" href="#/lab/${k}"><span class="num">${M[l.mod] ? `MÓDULO ${M[l.mod].n}` : ''}</span><h3>${l.title}</h3><p>${l.desc}</p></a>`).join('')}</div>`;
}
export function labView(k) {
  const l = LABS[k]; if (!l) return notFound();
  app().innerHTML = `<a class="eyebrow" href="#/laboratorios" style="text-decoration:none">‹ Laboratórios</a><h1>${l.title}</h1><p class="lead">${l.desc}</p><div data-lab="${k}"></div>
    ${M[l.mod] ? `<p class="no-print"><a class="btn" href="#/m/${l.mod}">Estudar o Módulo ${M[l.mod].n}: ${M[l.mod].title}</a></p>` : ''}`;
  mountLabs(app());
}

// ----------------------------------------------------------------- Cartões ilustrados
const DECKS = {
  signos: { title: 'Signos', icon: '♈︎', cards: () => SIGNS.map(s => ({ art: signArt(s.id, false), glyph: s.glyph, name: s.name, hook: signHook(s.id) })) },
  planetas: { title: 'Planetas', icon: '☉︎', cards: () => PLANETS.map(p => ({ art: planetArt(p.id, false), glyph: p.glyph, name: p.name, hook: planetHook(p.id) })) },
  elementos: { title: 'Elementos e modalidades', icon: '△', cards: () => [...Object.keys(ELEMENTS).map(e => ({ art: elementArt(e, false), glyph: '', name: ELEMENTS[e].name, hook: elementHook(e) })), ...Object.keys(MODALITIES).map(m => ({ art: modalityArt(m, false), glyph: '', name: MODALITIES[m].name, hook: modalityHook(m) }))] },
  casas: { title: 'Casas', icon: '⌂', cards: () => Array.from({ length: 12 }, (_, i) => ({ art: houseArt(i + 1, false), glyph: '', name: `Casa ${i + 1} · ${HOUSE_WORDS[i + 1][0]}`, hook: `A casa ${i + 1} fala de: ${HOUSE_WORDS[i + 1][1]}.` })) },
  aspectos: { title: 'Aspectos', icon: '△', cards: () => ASPECTS.map(a => ({ art: aspectArt(a.id, a.name, false), glyph: a.glyph, name: `${a.name} (${a.angle}°)`, hook: aspectHook(a.id) })) },
};
export function cards(deck) {
  const d = DECKS[deck];
  if (!d) {
    app().innerHTML = `<h1>🖼 Cartões ilustrados</h1><p class="lead">Aprenda olhando. Cada cartão mostra uma figura: tente lembrar o nome e depois toque para conferir.</p>
      <div class="grid grid-2">${Object.entries(DECKS).map(([k, x]) => `<a class="card module-card deck-card" href="#/cartoes/${k}"><span class="deck-prev">${x.cards()[0].art}</span><span><h3>${x.title}</h3><p>${x.cards().length} cartões</p></span></a>`).join('')}</div>
      <p class="note" style="margin-top:1.2rem">Dica: também há <a href="#/pratica">exercícios com figuras</a> misturados na Prática rápida e nos exercícios de cada módulo.</p>`;
    return;
  }
  let list = d.cards(), i = 0, flipped = false;
  const draw = () => {
    const c = list[i];
    app().innerHTML = `<a class="eyebrow" href="#/cartoes" style="text-decoration:none">‹ Cartões ilustrados</a><h1>${d.title}</h1>
      <div class="flash ${flipped ? 'flipped' : ''}" id="flash" role="button" tabindex="0" aria-label="Virar cartão">
        ${flipped ? `<div class="flash-back">${c.art}<div class="flash-name">${c.glyph ? `<span class="g">${c.glyph}</span> ` : ''}${c.name}</div><p class="flash-hook">${c.hook}</p></div>`
                  : `<div class="flash-front">${c.art}<p class="flash-ask">Quem é? Toque para ver.</p></div>`}
      </div>
      <div class="flash-nav"><button class="btn big" id="prev" ${i === 0 ? 'disabled' : ''}>‹ Anterior</button><span class="flash-count">${i + 1} de ${list.length}</span><button class="btn big primary" id="next">${i === list.length - 1 ? 'Recomeçar' : 'Próximo ›'}</button></div>
      <div class="row" style="justify-content:center;margin-top:.8rem"><button class="btn" id="shuffle">🔀 Embaralhar</button><a class="btn" href="#/cartoes">Outros baralhos</a></div>`;
    const flip = () => { flipped = !flipped; draw(); };
    $('#flash').onclick = flip; $('#flash').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
    $('#prev').onclick = () => { if (i > 0) { i--; flipped = false; draw(); } };
    $('#next').onclick = () => { i = (i + 1) % list.length; flipped = false; draw(); };
    $('#shuffle').onclick = () => { list = shuffle(list); i = 0; flipped = false; draw(); toast('Cartões embaralhados'); };
  };
  draw();
}

// ----------------------------------------------------------------- Glossário
export function glossary(q = '') {
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  app().innerHTML = `<h1>Glossário astrológico</h1><input type="search" class="search" placeholder="Pesquisar termo (ex.: orbe, dispositor, eclíptica)…" value="${esc(q)}" aria-label="Pesquisar no glossário"><div id="gl"></div>`;
  const draw = (term) => {
    const t = norm(term); const list = GLOSSARY.filter(g => !t || norm(g.t + ' ' + g.def + ' ' + g.did).includes(t));
    let last = ''; $('#gl').innerHTML = list.length ? list.map(g => { const L = norm(g.t)[0].toUpperCase(); const head = L !== last ? `<div class="letter">${L}</div>` : ''; last = L;
      return `${head}<div class="card term" id="t-${encodeURIComponent(g.t)}" style="margin:.7rem 0"><h3>${g.t}</h3><dl><dt>Definição</dt><dd>${g.def}</dd><dt>Explicação didática</dt><dd>${g.did}</dd><dt>Exemplo</dt><dd>${g.ex}</dd>
        <dt>Relação com outros conceitos</dt><dd>${g.rel.map(r => `<a href="#/glossario/${encodeURIComponent(r)}">${r}</a>`).join(' · ')}</dd></dl>${M[g.mod] ? `<p class="small">Estudado no <a href="#/m/${g.mod}">Módulo ${M[g.mod].n}</a></p>` : ''}</div>`; }).join('') : '<p class="muted">Nenhum termo encontrado.</p>';
  };
  const inp = app().querySelector('input'); inp.oninput = () => draw(inp.value); draw(q);
}

// ----------------------------------------------------------------- Biblioteca
export function library() {
  app().innerHTML = `<h1>Biblioteca de estudos</h1><p class="lead">Obras de referência reconhecidas, organizadas por módulo. Sempre que houver divergência, o Atlas indica se uma regra é <span class="tag trad">tradicional</span> ou <span class="tag mod">moderna</span>.</p>
    ${REFS.map(r => `<div class="ref"><b>${r.t}</b> — ${r.a} (${r.y}) <span class="tag ${SCHOOL[r.school][1]}">${SCHOOL[r.school][0]}</span><br><span class="small">${r.note}</span><br><span class="small">Módulos: ${r.mods.map(id => `<a href="#/m/${id}">${M[id].n}</a>`).join(', ')}</span></div>`).join('')}
    <h2>Por módulo</h2>${MODULES.map(m => { const rs = REFS.filter(r => r.mods.includes(m.id)); return `<p><b>${m.n}. ${m.title}:</b> ${rs.length ? rs.map(r => `<i>${r.t}</i> (${r.a})`).join('; ') : '—'}</p>`; }).join('')}
    <p class="note">As referências indicam onde aprofundar o estudo. O texto do Atlas é original; não reproduz trechos dessas obras.</p>`;
}

// ----------------------------------------------------------------- Meu aprendizado
export function learning() {
  const s = store.get(); const tags = Object.entries(s.tags).map(([k, v]) => ({ k, ...v, pct: Math.round(100 * v.right / (v.right + v.wrong)) })).filter(t => t.right + t.wrong >= 2).sort((a, b) => a.pct - b.pct);
  const due = store.dueReviews().length; const lv = store.level();
  const TAGN = { historia: 'História', astronomia: 'Astronomia', zodiaco: 'Zodíaco', calculo: 'Cálculos angulares', movimento: 'Movimento aparente', mapa: 'Mapa natal', relacoes: 'Relações entre signos', classificacao: 'Classificação', signos: 'Signos', elementos: 'Elementos', modalidades: 'Modalidades', polaridades: 'Polaridades', planetas: 'Planetas', regencias: 'Regências', dignidades: 'Dignidades', casas: 'Casas', aspectos: 'Aspectos', dispositores: 'Dispositores', figuras: 'Reconhecer figuras', configuracoes: 'Configurações', leitura: 'Leitura técnica', integracao: 'Integração', simbolos: 'Símbolos' };
  app().innerHTML = `<h1>Meu aprendizado</h1>
    <div class="grid grid-3"><div class="card stat"><b>${totalPct()}%</b><span>do curso</span></div><div class="card stat"><b>Nível ${lv}</b><span>${s.xp} XP</span></div>
    <div class="card stat"><b>🔥 ${store.currentStreak()}</b><span>dias seguidos (recorde ${s.streak.best})</span></div><div class="card stat"><b>${Object.values(s.modules).filter(m => m.crown).length}/12</b><span>coroas</span></div></div>
    <div class="row" style="margin:1rem 0"><a class="btn gold" href="#/revisao">↻ Revisar (${due} pendentes)</a><a class="btn" href="#/pratica">⚡ Prática rápida</a>${s.last ? `<a class="btn primary" href="${s.last.hash}">▶ Retomar: ${esc(s.last.title)}</a>` : ''}</div>
    <h2>Módulos</h2>${MODULES.map(m => { const st = s.modules[m.id]; return `<div class="row" style="margin:.4rem 0"><a href="#/m/${m.id}" style="width:16rem">${m.n}. ${m.title}</a><div class="progress" style="flex:1"><i style="width:${modulePct(m)}%"></i></div><small style="width:9rem">${lessonsDone(m)}/${m.lessons.length} · ${st ? `aval. ${st.best || 0}%` : 'não iniciado'} ${crown(m)}</small></div>`; }).join('')}
    <h2>Assuntos com maior dificuldade</h2>${tags.length ? tags.slice(0, 8).map(t => `<div class="row" style="margin:.3rem 0"><span style="width:14rem">${TAGN[t.k] || t.k}</span><div class="progress" style="flex:1"><i style="width:${t.pct}%;background:${t.pct < 60 ? 'var(--bad)' : t.pct < 80 ? 'var(--gold)' : 'var(--ok)'}"></i></div><small style="width:7rem">${t.pct}% (${t.right + t.wrong})</small></div>`).join('') : '<p class="muted">Faça alguns exercícios para ver suas estatísticas.</p>'}
    <h2>Conquistas</h2><div class="grid grid-3">${BADGES.map(([id, label]) => `<div class="card" style="opacity:${s.badges[id] ? 1 : .45}">${s.badges[id] ? '🏅' : '🔒'} ${label}</div>`).join('')}</div>
    <h2>Histórico recente</h2>${s.quizzes.length ? `<div class="table-wrap"><table><thead><tr><th>Data</th><th>Atividade</th><th>Acertos</th><th>XP</th></tr></thead><tbody>${s.quizzes.slice(-10).reverse().map(q => `<tr><td>${new Date(q.at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</td><td>${esc(q.id)}</td><td>${q.correct}/${q.total}</td><td>+${q.xp}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Nenhum exercício ainda.</p>'}
    <h2>Backup dos estudos</h2><div class="card"><p>Seu progresso fica salvo apenas neste aparelho. Faça um backup de vez em quando (por exemplo, para o iCloud Drive) — principalmente antes de apagar dados do Safari ou trocar de iPad.</p>
    <div class="row"><button class="btn primary" id="exp">⤓ Exportar backup</button><label class="btn">⤒ Restaurar backup<input type="file" accept="application/json,.json" id="imp" hidden></label>
    <label class="field" style="flex-direction:row;align-items:center;gap:.5rem">Meta diária <select id="goal">${[10, 20, 30, 50, 80].map(g => `<option ${g === s.daily.goal ? 'selected' : ''}>${g}</option>`).join('')}</select> XP</label>
    <span class="spacer"></span><button class="btn ghost small" id="rst">Apagar progresso</button></div></div>`;
  $('#exp').onclick = () => download(`atlas-astrologico-backup-${store.today()}.json`, store.exportJSON());
  $('#imp').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { store.importJSON(await f.text()); toast('Backup restaurado'); learning(); document.dispatchEvent(new CustomEvent('atlas:stats')); } catch (err) { toast('Erro: ' + err.message); } };
  $('#goal').onchange = (e) => { s.daily.goal = +e.target.value; store.save(); toast('Meta atualizada'); };
  $('#rst').onclick = () => { if (confirm('Apagar todo o progresso deste aparelho? Esta ação não pode ser desfeita (a menos que você tenha um backup).')) { store.reset(); learning(); document.dispatchEvent(new CustomEvent('atlas:stats')); } };
}

// ----------------------------------------------------------------- Instalação
export function install() {
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  app().innerHTML = `<h1>Instalar no iPad e usar offline</h1>
    ${standalone ? '<p class="chip ok">✓ Você já está usando o Atlas instalado na tela inicial.</p>' : ''}
    <div class="card"><h3 style="margin-top:0">Adicionar à tela inicial (Safari)</h3><ol>
      <li>Abra o endereço do Atlas no <b>Safari</b> (com internet, apenas na primeira vez).</li>
      <li>Toque no botão <b>Compartilhar</b> (quadrado com seta para cima) na barra do Safari.</li>
      <li>Role e toque em <b>Adicionar à Tela de Início</b>. Confirme o nome "Atlas" e toque em <b>Adicionar</b>.</li>
      <li>Abra o Atlas pelo ícone novo uma vez, ainda com internet, e navegue por alguns módulos: o aplicativo baixa todo o conteúdo para uso offline.</li>
      <li>Pronto: a partir daí ele abre mesmo sem conexão.</li></ol></div>
    <div class="card" style="margin-top:1rem"><h3 style="margin-top:0">Estado neste aparelho</h3><p id="sw-state">Verificando…</p></div>
    <div class="note" style="margin-top:1rem"><b>Importante.</b> O app instalado na tela inicial e o Safari guardam dados separadamente. Estude sempre pelo ícone instalado e use <a href="#/aprendizado">Exportar backup</a> periodicamente.</div>`;
  (async () => { const el = $('#sw-state'); if (!el) return; if (!('serviceWorker' in navigator)) { el.textContent = 'Este navegador não suporta funcionamento offline.'; return; }
    const reg = await navigator.serviceWorker.getRegistration(); const keys = await caches.keys().catch(() => []);
    let n = 0; for (const k of keys) n += (await (await caches.open(k)).keys()).length;
    el.innerHTML = reg?.active ? `✓ Modo offline ativo · ${n} arquivos guardados no aparelho.` : 'Modo offline ainda não ativado (abra com internet e recarregue a página).'; })();
}

export function notFound() { app().innerHTML = '<h1>Página não encontrada</h1><a class="btn" href="#/">Ir para o início</a>'; }
