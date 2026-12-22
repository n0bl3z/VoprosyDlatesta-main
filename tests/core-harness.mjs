// Запускает ядро подбора вопросов прямо из app.js: свои часы, хранилище в памяти, без DOM и сети
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const bank = (file, name) => new Function(readFileSync(ROOT + file, "utf8") + ";return " + name)();

export function rng(seed) { // mulberry32
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function loadCore({ src = readFileSync(ROOT + "app.js", "utf8"), questions, random = rng(1), now = 0, examDate = "", mode = "normal" }) {
  const clock = { now };
  class FakeDate extends Date {
    constructor(...a) { super(...(a.length ? a : [clock.now])); }
    static now() { return clock.now; }
  }
  const store = {};
  const el = () => ({ textContent: "", disabled: false });
  const env = {
    Date: FakeDate,
    storageGet: k => store[k] ?? null,
    storageSet: (k, v) => { store[k] = String(v); return true; },
    subjects: { s: { questions, examDate } },
    state: { selectedSubject: "s", quizMode: mode, questions: [], wrongQuestions: [], currentIndex: 0, score: 0 },
    elements: { totalQuestions: el(), nextBtn: el(), currentScore: el(), feedback: el() },
    getSubjectQuestionsPool: () => env.subjects.s.questions,
    isSmart: () => env.state.quizMode === "smart",
    showFeedback: (ok, text) => { env.elements.feedback.textContent = text; },
    updateStartInfo: () => {},
    setTimeout: () => {},
    shuffleArray: a => {
      const r = [...a];
      for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
      return r;
    },
  };
  const block = src.slice(src.indexOf("const FSRS_PARAMS"), src.indexOf("// Генерация уникального ID"));
  const api = new Function(...Object.keys(env), block + `
    return { nextMemory, loadProgress, questionKey, questionChars, reviewGain, buildSmartQuiz, finishAnswer, uniqueQuestions,
      memorySummary: typeof memorySummary === 'function' && memorySummary, questionStats, statsId,
      ...(typeof buildNormalQuiz === 'function' && { buildNormalQuiz, availableAt, openError }) };`)(...Object.values(env));
  const pick = { smart: api.buildSmartQuiz, normal: api.buildNormalQuiz ?? ((pool, _, n) => env.shuffleArray(pool).slice(0, n)) }; // в main — случайные
  const build = (n = 40) => pick[env.state.quizMode](env.subjects.s.questions, "s", n);

  // Проходит попытку целиком; answer(q) → { ok, ms? }. Возвращает журнал ответов
  const run = (answer, { n = 40, pause = 5000, limit = 2000, until = Infinity } = {}) => {
    const { state } = env;
    Object.assign(state, { questions: build(n), wrongQuestions: [], currentIndex: 0, score: 0 });
    const planned = state.questions.length, log = [];
    for (; state.currentIndex < state.questions.length; state.currentIndex++) {
      if (log.length >= limit || clock.now >= until) return Object.assign(log, { planned, endless: true });
      const q = state.questions[state.currentIndex];
      state.questionShownAt = clock.now;
      const a = answer(q, state.currentIndex);
      clock.now += a.ms ?? 3000 + api.questionChars(q) * 60;
      api.finishAnswer(q, a.ok, "");
      log.push({ q, key: api.questionKey(q), ok: a.ok, reask: !!q.reask, at: state.currentIndex, time: clock.now,
         text: env.elements.feedback.textContent });
      clock.now += pause;
    }
    return Object.assign(log, { planned, endless: false });
  };
  return { ...api, env, clock, store, build, run, progress: () => api.loadProgress("s") };
}
