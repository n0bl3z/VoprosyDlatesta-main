// node --test tests/scheduler.test.mjs — подбор «40 вопросов», неизменность умного режима и общая история ответов
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { loadCore, bank, rng, ROOT } from "./core-harness.mjs";

const MAIN = execFileSync("git", ["show", "68c164c:app.js"], { cwd: ROOT, maxBuffer: 1e8 }).toString();
const MIN = 60000, HOUR = 3600000, DAY = 24 * HOUR, at = s => new Date(s).getTime(), T0 = at("2026-12-20T18:00");
const make = n => Array.from({ length: n }, (_, i) => ({ id: i, question: `Вопрос ${i} ` + "x".repeat(40),
  answers: ["а", "б", "в", "г", "д"].map((t, j) => ({ text: `${t}${i}`, isCorrect: j === 0 })) }));
const core = (n, o = {}) => loadCore({ questions: make(n), now: T0, ...o });
const eve = (n, time = "10:00", examDate = "2026-12-23") => core(n, { examDate, now: at("2026-12-22T" + time) });
const seed = (c, entries) => { c.store["progress:s"] = JSON.stringify(entries); };
const keyOf = i => `Вопрос ${i} ${"x".repeat(40)}\nа${i}`;
const many = (from, to, entry) => Object.fromEntries(Array.from({ length: to - from }, (_, i) => [keyOf(from + i), entry(from + i)]));
const failed = last => ({ S: 0.1, D: 7, last, wrong: true, err: last, ok: 0, next: last + 5 * MIN });
const passed = last => ({ S: 60, D: 3, last, wrong: false, err: 0, ok: 2, next: last + 8 * HOUR });
const unique = quiz => new Set(quiz.map(q => q.id)).size;

// ---------- «40 вопросов» ----------

test("всегда полный подход без дублей: любая история, размер банка и дата экзамена", () => {
  for (let s = 1; s <= 80; s++) {
    const r = rng(s), n = s % 9 === 0 ? 350 : 1 + Math.floor(r() * 120);
    const c = core(n, { random: r, examDate: ["", "2026-12-20", "2026-12-21", "2026-12-23", "2026-12-01"][s % 5] });
    for (let d = 0; d < 6; d++) {
      const log = c.run(() => ({ ok: r() < 0.5, ms: r() * 200000 }));
      assert.equal(log.length, Math.min(40, n));
      assert.equal(new Set(log.map(x => x.key)).size, log.length, "вопрос один раз за подход");
      c.clock.now += r() < 0.5 ? 0 : r() * DAY; // сразу «Пройти ещё раз» или позже
    }
  }
  assert.equal(core(0).build().length, 0);
});

test("ошибка: 4:59 ещё рано, 5:00 — в следующем подходе и среди первых", () => {
  for (const examDate of ["", "2026-12-22", "2026-12-23", "2026-12-31"]) {
    const c = eve(200, "10:00", examDate), last = c.clock.now;
    seed(c, { [keyOf(7)]: { ...failed(last), next: last + 25 * MIN } }); // 25 минут — пауза версий 2.13–2.14
    c.clock.now = last + 5 * MIN - 1000;
    assert.ok(!c.build().some(q => q.id === 7), "4:59 " + examDate);
    c.clock.now = last + 5 * MIN;
    assert.equal(c.build()[0].id, 7, "5:00 " + examDate);
  }
});

test("накануне: ошибка — 5 минут, успех — 2,5 часа, второй подряд — утро дня экзамена", () => {
  const c = eve(1), step = (t, ok) => { c.clock.now = t; c.run(() => ({ ok, ms: 0 })); return c.progress()[keyOf(0)]; };
  let m = step(c.clock.now, false);
  assert.equal(m.next - m.last, 5 * MIN);
  m = step(m.next, false);
  assert.equal(m.next - m.last, 5 * MIN);
  m = step(m.next, true);
  assert.equal(m.next - m.last, 150 * MIN);
  assert.ok(m.err, "один верный ответ ошибку не снимает");
  m = step(m.next, true);
  assert.equal(m.err, 0);
  assert.equal(m.next, at("2026-12-23T06:00"));
  m = step(at("2026-12-23T07:00"), true); // в день экзамена следующего утра уже нет
  assert.equal(m.next - m.last, 150 * MIN);
});

test("экзамен не скоро: после верного ответа — через 8 часов, ответ через ночь исправляет ошибку сразу", () => {
  const c = core(1);
  c.run(() => ({ ok: false, ms: 0 }));
  c.clock.now += 10 * HOUR;
  c.run(() => ({ ok: true, ms: 0 }));
  const m = c.progress()[keyOf(0)];
  assert.equal(m.err, 0);
  assert.equal(m.next - m.last, 8 * HOUR);
});

test("ошибок не больше 30%, пока есть новые или повторы; потом идут все готовые", () => {
  const errors = (fresh, wrong, o = {}) => {
    const c = core(fresh + wrong, o.core);
    seed(c, many(0, wrong, i => failed(T0 - DAY - i)));
    if (o.rechecks) c.store["rechecks:s"] = JSON.stringify(o.rechecks);
    const quiz = c.build();
    assert.equal(unique(quiz), 40);
    return quiz.filter(q => q.id < wrong).length;
  };
  const core1 = { examDate: "2026-12-21" };
  assert.equal(errors(300, 50, { core: core1 }), 8);
  assert.equal(errors(300, 50, { core: core1, rechecks: Array(20).fill(1) }), 4);
  assert.equal(errors(300, 50, { core: core1, rechecks: Array(20).fill(0) }), 12);
  assert.equal(errors(300, 50, { rechecks: "битое" }), 8);
  assert.equal(errors(300, 2), 2, "лишние места достаются новым");
  assert.equal(errors(100, 50, { core: { examDate: "2026-12-31" } }), 12, "и когда времени много");
  assert.equal(errors(10, 50), 30, "новых всего 10 — остальное готовые ошибки, а не добор");
});

test("нет готовых и новых — добор теми, что дольше всего не показывались", () => {
  const c = eve(100), now = c.clock.now;
  seed(c, many(0, 100, i => passed(now - (i + 1) * 1000))); // все пройдены только что, 99-й — раньше всех
  const quiz = c.build();
  assert.equal(unique(quiz), 40);
  assert.ok(quiz.every(q => q.id >= 60));
  seed(c, many(0, 95, i => passed(now - (i + 1) * 1000))); // пять новых входят обязательно
  assert.equal(c.build().filter(q => q.id >= 95).length, 5);
});

test("верный ответ раньше срока ошибку не исправляет и срок не сдвигает", () => {
  const c = eve(1);
  c.run(() => ({ ok: false, ms: 0 }), { pause: 0 });
  const { err, next } = c.progress()[keyOf(0)];
  for (let i = 0; i < 3; i++) c.run(() => ({ ok: true, ms: 1000 }), { pause: 0 });
  const m = c.progress()[keyOf(0)];
  assert.deepEqual([m.err, m.next, m.ok], [err, next, 0]);
});

test("не показанный вопрос в память не попадает, время ответа на неё не влияет", () => {
  const S = ms => { const c = core(50), log = c.run(() => ({ ok: true, ms }), { limit: 3 }); assert.equal(Object.keys(c.progress()).length, 3); return c.progress()[log[0].key].S; };
  assert.equal(S(300), S(150000));
  assert.equal(S(300), S(900000));
});

test("среди новых первыми — те, что другим даются труднее; свежие ошибки не ждут за давним долгом", () => {
  const c = core(3);
  c.questionStats.s = { [c.statsId(make(3)[0])]: { n: 50, wrong: 1 }, [c.statsId(make(3)[2])]: { n: 50, wrong: 45 } };
  assert.equal(c.build(1)[0].id, 2);
  const d = eve(300), now = d.clock.now;
  seed(d, many(0, 104, i => failed(i < 100 ? now - DAY - i : now - 6 * MIN)));
  const errors = d.build().filter(q => q.id < 104);
  assert.equal(errors.length, 8);
  assert.equal(errors.filter(q => q.id >= 100).length, 4);
});

// ---------- умный режим как в main ----------

test("умный режим: при одинаковой истории и генераторе подбор, повторы, память и сводка совпадают с main", () => {
  for (let s = 1; s <= 60; s++) {
    const r0 = rng(s * 7919), n = 5 + Math.floor(r0() * 200), examDate = ["", "2026-12-21", "2026-12-23", "2026-12-20"][s % 4];
    const run = src => {
      const r = rng(s), c = core(n, { src, random: rng(s + 1), examDate, mode: "smart" }), out = [];
      // история с полями обычного режима, из 2.14 и в прежних форматах
      const h = rng(s + 2);
      seed(c, many(0, Math.floor(n * h()), i => [{ box: i % 5, due: T0 - i * HOUR }, { s: 5 + i, d: 6, last: T0 - i * HOUR, wrong: i % 2 > 0 },
        { S: 0.1 + h() * 9, D: 1 + h() * 9, last: T0 - h() * 5 * DAY, wrong: h() < 0.4 },
        { S: h() * 9 + 0.1, D: 5, last: T0 - h() * DAY, wrong: h() < 0.4, err: T0 - HOUR, ok: 1, next: T0 + HOUR * h(), hint: true }][i % 4]));
      for (let d = 0; d < 4; d++) {
        const { score } = c.env.state, m = c.memorySummary("s");
        const log = c.run(() => ({ ok: r() < 0.6, ms: r() * 250000 }), { limit: 300 });
        out.push({ score, m, log: log.map(x => [x.key, x.ok, x.reask]), final: c.env.state.score, wrong: c.env.state.wrongQuestions.map(q => q.id) });
        c.clock.now += r() * DAY;
      }
      const memory = Object.entries(c.progress()).map(([k, { S, D, last, wrong }]) => [k, S, D, last, wrong]);
      return { out, memory, pace: c.store.answerPace };
    };
    assert.deepEqual(run(undefined), run(MAIN), `история ${s}`);
  }
});

test("умный режим на банке ТИАД: первый подход побайтно как в main", () => {
  const questions = bank("tiad_questions.js", "tiadQuestions");
  const quiz = src => loadCore({ src, questions, now: T0, examDate: "2026-12-23", mode: "smart", random: rng(5) }).build().map(q => q.id);
  assert.deepEqual(quiz(undefined), quiz(MAIN));
});

// ---------- общая история ----------

test("режимы вперемешку: записи целы, main их читает и продолжает, возврат на новую версию ничего не теряет", () => {
  const c = core(120), r = rng(3), answer = () => ({ ok: r() < 0.6, ms: 2000 + r() * 30000 });
  for (const mode of ["normal", "smart", "normal", "smart", "normal"]) {
    c.env.state.quizMode = mode;
    c.run(answer);
    c.clock.now += 3 * HOUR;
  }
  const before = c.progress(), sound = p => Object.values(p).every(m => [m.S, m.D, m.last].every(Number.isFinite) && typeof m.wrong === "boolean");
  assert.ok(sound(before) && Object.values(before).every(m => Number.isFinite(m.next)));

  const old = core(120, { src: MAIN, mode: "smart", now: c.clock.now }); // откат
  Object.assign(old.store, c.store);
  assert.deepEqual(old.progress(), before);
  assert.ok(Number.isFinite(old.memorySummary("s").score));
  const log = old.run(answer);
  assert.ok(sound(old.progress()));
  const untouched = Object.keys(before).filter(k => !log.some(x => x.key === k));
  untouched.forEach(k => assert.deepEqual(old.progress()[k], before[k]));

  const again = core(120, { now: old.clock.now + 6 * MIN }); // снова новая
  Object.assign(again.store, old.store);
  assert.equal(unique(again.build()), 40);
  again.run(answer);
  assert.ok(sound(again.progress()));
  assert.ok(Object.keys(before).every(k => again.progress()[k]));
});

test("умный режим → обычный: ошибка готова через 5 минут, повтор внутри попытки её не снимает; медленный верный ответ — не ошибка", () => {
  const c = core(60, { mode: "smart" });
  const log = c.run((q, i) => ({ ok: i > 0, ms: i === 1 ? 170000 : 6000 }), { pause: 0 }); // первый — ошибка, второй — очень долго
  const wrong = c.progress()[log[0].key], slow = c.progress()[log[1].key];
  assert.ok(log.filter(x => x.key === log[0].key).length > 1, "умный режим переспросил");
  assert.equal(wrong.err, log[0].time);
  assert.equal(wrong.next, log[0].time + 5 * MIN);
  assert.deepEqual([slow.err, slow.next], [0, log[1].time + 8 * HOUR]);
  c.env.state.quizMode = "normal";
  c.clock.now = Math.max(c.clock.now, wrong.next);
  assert.equal(c.questionKey(c.build()[0]), log[0].key);
});

test("обычный → умный: отвеченное вопросами из новых не считается, прогресс main в обычном режиме учтён", () => {
  const c = core(80), done = new Set(c.run(() => ({ ok: true })).map(x => x.key));
  c.env.state.quizMode = "smart";
  assert.ok(c.build().every(q => !done.has(c.questionKey(q))));
  const m = core(45); // записи main без полей паузы: 40 верных только что, 5 ошибок
  seed(m, { ...many(0, 40, () => ({ S: 2.3, D: 2, last: T0, wrong: false })), ...many(40, 45, () => ({ S: 0.13, D: 7, last: T0 - HOUR, wrong: false })) });
  assert.deepEqual(m.build().slice(0, 1).map(q => q.id >= 40), [true]);
  assert.equal(m.build().filter(q => q.id >= 40).length, 5);
});

test("банки: копии JavaScript склеены, похожие вопросы ТИАД с разными ответами — нет", () => {
  const c = core(1);
  assert.equal(c.uniqueQuestions(bank("javascript_questions.js", "javascriptQuestions")).length, 160);
  assert.equal(c.uniqueQuestions(bank("tiad_questions.js", "tiadQuestions")).length, 350);
});

test("все локальные файлы страницы подключены с одной версией, новых id нет", () => {
  const html = readFileSync(ROOT + "index.html", "utf8"), version = html.match(/version-tag">v([\d.]+)</)[1];
  const local = [...html.matchAll(/(?:src|href)="([^":]+\.(?:js|css)[^"]*)"/g)].map(m => m[1]);
  assert.equal(version, "2.16");
  assert.equal(local.length, 11);
  assert.ok(local.every(f => f.endsWith("?v=" + version)), local.join(" "));
});
