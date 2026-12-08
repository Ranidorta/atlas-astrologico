// =====================================================================
// Persistência local do progresso: IndexedDB (principal) + localStorage
// (espelho síncrono). Nada sai do dispositivo.
// =====================================================================
const DB = 'atlas-astrologico', STORE = 'kv', KEY = 'progress', LS = 'atlas-progress';

const blank = () => ({
  version: 1,
  createdAt: new Date().toISOString(),
  lessons: {},        // "m1/l2": { done: true, at }
  modules: {},        // "m1": { started, crown: 0..3, best: % }
  quizzes: [],        // histórico { id, at, correct, total, xp }
  tags: {},           // assunto -> { right, wrong }
  review: [],         // perguntas erradas a revisar: { qid, module, tag, due, box }
  last: null,         // { hash, title, at }
  xp: 0,
  streak: { count: 0, lastDay: null, best: 0 },
  daily: { day: null, xp: 0, goal: 30 },
  badges: {},
});

let state = blank();
let dbp = null;

function openDB() {
  if (!('indexedDB' in window)) return Promise.resolve(null);
  if (dbp) return dbp;
  dbp = new Promise((res) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => res(null);
  });
  return dbp;
}
async function idbGet() {
  const db = await openDB(); if (!db) return null;
  return new Promise((res) => { const t = db.transaction(STORE).objectStore(STORE).get(KEY); t.onsuccess = () => res(t.result || null); t.onerror = () => res(null); });
}
async function idbPut(v) {
  const db = await openDB(); if (!db) return;
  return new Promise((res) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(v, KEY); tx.oncomplete = res; tx.onerror = res; });
}

export async function load() {
  let fromIdb = await idbGet().catch(() => null);
  let fromLs = null; try { fromLs = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
  // usa a cópia mais recente
  const pick = [fromIdb, fromLs].filter(Boolean).sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''))[0];
  state = Object.assign(blank(), pick || {});
  // pede armazenamento persistente (reduz risco de limpeza automática)
  try { if (navigator.storage?.persist) navigator.storage.persist(); } catch (e) {}
  return state;
}

let saveTimer = null;
export function save() {
  state.savedAt = new Date().toISOString();
  try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) {}
  clearTimeout(saveTimer); saveTimer = setTimeout(() => idbPut(state), 150);
}
export const get = () => state;

// --- Dia/sequência ----------------------------------------------------
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function dayDiff(a, b) { return Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5); }
export function touchStreak() {
  const t = today(), s = state.streak;
  if (s.lastDay === t) return;
  s.count = (s.lastDay && dayDiff(s.lastDay, t) === 1) ? s.count + 1 : 1;
  s.lastDay = t; s.best = Math.max(s.best, s.count);
}
export function currentStreak() {
  const s = state.streak; if (!s.lastDay) return 0;
  return dayDiff(s.lastDay, today()) <= 1 ? s.count : 0;
}
export function addXp(n) {
  state.xp += n;
  if (state.daily.day !== today()) { state.daily.day = today(); state.daily.xp = 0; }
  state.daily.xp += n; touchStreak(); save();
}
export const level = (xp = state.xp) => Math.floor(Math.sqrt(xp / 40)) + 1;
export const levelRange = (lv) => [40 * (lv - 1) ** 2, 40 * lv ** 2];

// --- Aulas e módulos ----------------------------------------------------
export function markLesson(mid, lid) {
  const k = `${mid}/${lid}`; const first = !state.lessons[k]?.done;
  state.lessons[k] = { done: true, at: new Date().toISOString() };
  state.modules[mid] = Object.assign({ started: new Date().toISOString(), crown: 0, best: 0 }, state.modules[mid]);
  if (first) addXp(10); else save();
  return first;
}
export const lessonDone = (mid, lid) => !!state.lessons[`${mid}/${lid}`]?.done;
export function startModule(mid) { if (!state.modules[mid]) { state.modules[mid] = { started: new Date().toISOString(), crown: 0, best: 0 }; save(); } }
export function setLast(hash, title) { state.last = { hash, title, at: new Date().toISOString() }; save(); }

// --- Resultados de exercícios -------------------------------------------
export function recordAnswer(q, ok, moduleId) {
  const tag = q.tag || 'geral';
  const t = state.tags[tag] || (state.tags[tag] = { right: 0, wrong: 0 });
  ok ? t.right++ : t.wrong++;
  // revisão espaçada simples (caixas de Leitner: 1, 3, 7, 16 dias)
  const i = state.review.findIndex(r => r.qid === q.id);
  if (!ok) {
    const item = { qid: q.id, module: moduleId, tag, box: 0, due: today() };
    if (i >= 0) state.review[i] = item; else if (q.id) state.review.push(item);
  } else if (i >= 0) {
    const r = state.review[i]; r.box++;
    if (r.box >= 4) state.review.splice(i, 1);
    else { const d = new Date(); d.setDate(d.getDate() + [1, 3, 7, 16][r.box]); r.due = d.toISOString().slice(0, 10); }
  }
}
export function recordQuiz(id, correct, total, xp, moduleId, isExam) {
  state.quizzes.push({ id, at: new Date().toISOString(), correct, total, xp });
  if (state.quizzes.length > 300) state.quizzes.shift();
  if (moduleId && isExam) {
    const m = state.modules[moduleId] || (state.modules[moduleId] = { started: new Date().toISOString(), crown: 0, best: 0 });
    const pct = Math.round(100 * correct / total);
    m.best = Math.max(m.best || 0, pct);
    if (pct >= 80) m.crown = Math.min(3, (m.crown || 0) + 1);
    m.passed = m.passed || pct >= 80;
  }
  addXp(xp);
}
export const dueReviews = () => state.review.filter(r => r.due <= today());

export function award(id) { if (state.badges[id]) return false; state.badges[id] = new Date().toISOString(); save(); return true; }

// --- Backup ---------------------------------------------------------------
export function exportJSON() { return JSON.stringify({ app: 'atlas-astrologico', exportedAt: new Date().toISOString(), progress: state }, null, 2); }
export function importJSON(text) {
  const data = JSON.parse(text);
  if (data.app !== 'atlas-astrologico' || !data.progress) throw new Error('Arquivo não é um backup do Atlas Astrológico.');
  state = Object.assign(blank(), data.progress); save(); idbPut(state); return state;
}
export function reset() { state = blank(); save(); idbPut(state); }
