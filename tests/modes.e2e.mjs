// node tests/modes.e2e.mjs <dir> [light|dark] — «40 вопросов» и умный режим на 390px настоящими касаниями,
// обновление с main и откат на одном localStorage, старый index.html из кеша, работа без Firebase
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { ROOT } from "./core-harness.mjs";
import { launch, sleep } from "./isolated-chromium.mjs";

const [, , out, theme = "light"] = process.argv;
mkdirSync(out, { recursive: true });
const git = f => execFileSync("git", ["show", "68c164c:" + f], { cwd: ROOT, maxBuffer: 1e8 });
let fromMain = () => false; // какие файлы отдавать из main
const server = createServer((req, res) => {
  const f = new URL(req.url, "http://x").pathname.slice(1);
  if (!/^[\w-]+\.(html|js|css)$/.test(f)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { "Cache-Control": "no-store", "Content-Type": { html: "text/html", js: "text/javascript", css: "text/css" }[f.split(".").pop()] + "; charset=utf-8" })
    .end(fromMain(f) ? git(f) : readFileSync(ROOT + f));
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const { cdp, ev, shot, errors, attempts, close } = await launch(out, "profile-modes-" + theme);
await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const Real = Date, shift = () => Number(localStorage.getItem('__shift')) || 0;
  window.Date = class extends Real {
    constructor(...a) { super(...(a.length ? a : [Real.now() + shift()])); }
    static now() { return Real.now() + shift(); }
  };
  window.__setClock = t => localStorage.setItem('__shift', t - Real.now());
  window.confirm = () => true;
  if (localStorage.getItem('__noFirebase')) delete window.firebase; // SDK не загрузился
  window.__byText = s => [...document.querySelectorAll('.screen.active button')].find(b => b.textContent.trim().startsWith(s));
})()` });
await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await cdp("Emulation.setTouchEmulationEnabled", { enabled: true });

const open = async () => { await cdp("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/index.html` }); await sleep(1200); };
const js = f => ev(`(${f})()`);
const at = async css => { // середина элемента на экране
  const p = await ev(`(() => { const e = document.querySelector(${JSON.stringify(css)}); e.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
  await sleep(60);
  return p;
};
const touch = async p => { await cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [p] }); await cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); };
const tap = async css => { await touch(await at(css)); await sleep(80); };
const doubleTap = async css => { const p = await at(css); await touch(p); await sleep(90); await touch(p); await sleep(450); };
const view = () => js(`() => ({ i: state.currentIndex, n: state.questions.length, answered: state.answered, picked: state.selectedAnswers.length,
  feedback: elements.feedback.textContent.trim(), next: !elements.nextBtn.disabled, screen: document.querySelector('.screen.active').id,
  right: document.querySelectorAll('.answer-btn.correct').length, score: state.score, mode: state.quizMode, timer: elements.timer.textContent })`);
// оставшуюся попытку проходит кликами: ok(i) — верно ли отвечать
const finish = (ok = "() => true") => ev(`(() => { const ok = ${ok}, texts = new Set(), blocked = [];
  for (let k = 0; document.getElementById('quiz-screen').classList.contains('active') && k < 500; k++) {
    if (!state.answered) {
      const all = [...document.querySelectorAll('.answer-btn')], want = Boolean(ok(state.currentIndex));
      if (state.isMultiAnswer) { all.filter(b => (b.dataset.correct === 'true') === want).forEach(b => b.click()); elements.confirmBtn.click(); }
      else all.find(b => (b.dataset.correct === 'true') === want).click();
    }
    texts.add(elements.feedback.textContent.trim());
    if (elements.nextBtn.disabled) { blocked.push(state.currentIndex); break; }
    elements.nextBtn.click();
  }
  return { texts: [...texts].sort(), blocked }; })()`);
const stored = subject => ev(`JSON.parse(localStorage.getItem('progress:${subject}') || '{}')`);
const setClock = t => ev(`__setClock(${typeof t === "number" ? t : `new Date('${t}').getTime()`})`);
const start = async mode => { await sleep(350); await ev(`document.querySelector('.screen.active').id === 'start-screen' || showScreen('start'); updateSecretModeUI(); document.getElementById('mode-${mode}').click()`); await tap("#start-btn"); await sleep(400); assert.equal((await view()).screen, "quiz-screen"); };
const BAD = /быстр|медлен|долго|повтор|верн[её]т|догадк|запомн|пауз|минут|частично/i;

try {
  await open();
  await ev(`localStorage.clear(); localStorage.setItem('userName', 'Тест'); localStorage.setItem('userId', 'user_test'); localStorage.setItem('selectedSubject', 'tiad');
    localStorage.setItem('theme', '${theme}'); localStorage.setItem('quizMode', 'smart')`); // quizMode сохраняла 2.15
  await setClock("2026-12-22T10:00");
  await open();

  // ---------- обычный режим ----------
  assert.equal(await ev(`document.documentElement.dataset.theme || document.documentElement.className || document.body.className`).then(t => /dark/.test(t)), theme === "dark");
  assert.equal((await view()).mode, "normal", "обычный режим выбран по умолчанию");
  assert.equal(await ev(`document.querySelector('.mode-btn.active .mode-label').textContent`), "40 вопросов с таймером");
  assert.deepEqual(await ev(`['info-questions', 'info-points', 'info-time'].map(i => document.getElementById(i).textContent)`), ["40", "2,5", "40"]);
  await shot(`${theme}-normal-start`, 390, 844);
  await tap("#start-btn"); await sleep(400);
  let v = await view();
  assert.deepEqual([v.n, v.i, v.screen], [40, 0, "quiz-screen"]);
  assert.match(v.timer, /^(40:00|39:5\d)$/);

  await tap('.answer-btn[data-correct="false"]');
  v = await view();
  assert.deepEqual([v.feedback, v.next, v.right], ["Неправильно.", true, 1], "неверно: кнопка сразу доступна, верный вариант показан");
  await shot(`${theme}-normal-wrong`, 390, 844);
  await doubleTap("#next-btn");
  v = await view();
  assert.deepEqual([v.i, v.answered, v.picked], [1, false, 0], "двойное касание: следующий вопрос, ответа на нём нет");
  await tap('.answer-btn[data-correct="true"]');
  v = await view();
  assert.deepEqual([v.feedback, v.next], ["Правильно!", true]);
  await shot(`${theme}-normal-right`, 390, 844);
  for (let k = 2; k < 14; k++) { // двойные касания на вопросах разной высоты
    await doubleTap("#next-btn");
    v = await view();
    assert.deepEqual([v.i, v.answered, v.picked], [k, false, 0], "двойное касание, вопрос " + k);
    await tap(`.answer-btn[data-correct="${k % 2 === 0}"]`);
  }
  await ev(`elements.nextBtn.click()`);
  await finish("i => i < 38 && i % 2 === 0");
  assert.equal((await view()).screen, "results-screen");
  assert.equal(await ev(`document.getElementById('results-screen').innerText.includes('верные ответы')`), false);
  assert.deepEqual(await ev(`['correct-count', 'wrong-count', 'final-score', 'retry-wrong-btn'].map(i => document.getElementById(i).textContent)`), ["19", "21", "48", "Повторить ошибки (21)"]);
  await shot(`${theme}-normal-results`, 390, 844);
  const first = await stored("tiad"), wrong = Object.keys(first).filter(k => first[k].wrong);
  assert.deepEqual([Object.keys(first).length, wrong.length], [40, 21]);

  // «Пройти ещё раз» сразу: новых много, ошибок ещё нет; через 5 минут они в следующем подходе
  await tap("#restart-btn"); await sleep(400);
  assert.equal(await js(`() => state.questions.filter(q => ${JSON.stringify(wrong)}.includes(questionKey(q))).length`), 0);
  await setClock(Math.max(...wrong.map(k => first[k].last)) + 5 * 60000);
  await ev(`exitQuiz()`);
  await start("normal");
  const back = await js(`() => state.questions.map(q => ${JSON.stringify(wrong)}.includes(questionKey(q)))`);
  assert.equal(back.length, 40);
  assert.ok(back[0] && back.filter(Boolean).length >= 4 && back.filter(Boolean).length <= 12, "ошибки вернулись: " + back.filter(Boolean).length);

  // перезагрузка посреди подхода: отвеченное сохранено, остальное не тронуто
  await tap('.answer-btn[data-correct="false"]');
  const reloaded = await js(`() => questionKey(state.questions[0])`), size = Object.keys(await stored("tiad")).length;
  await open();
  assert.equal(Object.keys(await stored("tiad")).length, size);
  assert.ok((await stored("tiad"))[reloaded].wrong);

  // конец таймера: без ответа — не ошибка в памяти
  await start("normal");
  const before = await stored("tiad");
  await tap('.answer-btn[data-correct="true"]');
  const asked = await js(`() => { state.timeRemaining = 1; return state.questions.map(questionKey); }`);
  await sleep(1500);
  assert.equal((await view()).screen, "results-screen");
  await shot(`${theme}-normal-timeout`, 390, 844);
  const after = await stored("tiad");
  asked.slice(1).forEach(k => assert.deepEqual(after[k], before[k]));
  assert.equal(after[asked[0]].wrong, false);

  // весь банк только что пройден; потом — маленький банк
  await ev(`localStorage.setItem('progress:tiad', JSON.stringify(Object.fromEntries(tiadQuestions.map((q, i) => [questionKey(q),
    { S: 3, D: 5, last: Date.now() - i * 1000, wrong: i % 3 === 0, err: i % 3 ? 0 : Date.now() - i * 1000, ok: i % 3 ? 1 : 0, next: Date.now() + 9e6 }]))))`);
  await ev(`showScreen('start'); updateSecretModeUI()`);
  assert.equal(await ev(`document.getElementById('start-btn').disabled`), false);
  assert.equal(await ev(`/пауз|через \\d|ещё рано/i.test(document.getElementById('start-screen').innerText)`), false);
  await start("normal");
  v = await view();
  assert.deepEqual([v.n, v.screen], [40, "quiz-screen"], "старт, когда всё недавно пройдено");
  await ev(`exitQuiz(); window.__bank = subjects.tiad.questions; subjects.tiad.questions = __bank.slice(0, 3); localStorage.removeItem('progress:tiad'); updateStartInfo()`);
  for (let k = 0; k < 3; k++) { await start("normal"); assert.equal((await view()).n, 3); await finish("i => i > 0"); }

  // вопрос с несколькими ответами
  const multi = await js(`() => { const real = subjects.innovation.questionsV2.filter(isMultiAnswerQuestion);
    window.__realMulti = real.length;
    const own = n => ({ id: 'm' + n, question: 'Выберите чётные, набор ' + n, answers: [1, 2, 3, 4, 5].map(x => ({ text: String(x), isCorrect: x % 2 === 0 })) });
    subjects.tiad.questions = [...real, own(1), own(2)].slice(0, 2); return subjects.tiad.questions.length; }`);
  console.log("настоящих вопросов с несколькими ответами:", await ev("__realMulti"));
  assert.equal(multi, 2);
  await start("normal");
  await tap('.answer-btn[data-correct="true"]'); await tap("#confirm-btn"); // часть верных — это неправильно
  v = await view();
  assert.equal(v.feedback, "Неправильно."); assert.ok(v.next && v.right > 1);
  await shot(`${theme}-multi-wrong`, 390, 844);
  await doubleTap("#next-btn");
  v = await view();
  assert.deepEqual([v.i, v.answered, v.picked], [1, false, 0]);
  assert.deepEqual((await finish()).texts, ["Правильно!"]);
  await ev(`subjects.tiad.questions = __bank; localStorage.removeItem('progress:tiad')`);

  // ---------- умный режим ----------
  await setClock("2026-12-22T12:00");
  await open();
  await ev(`document.getElementById('mode-smart').click()`);
  assert.match(await ev(`document.getElementById('smart-hint').textContent`), /^Прогноз на экзамене 23 декабря: ≈20 из 100 · помните к нему: 0 из 350 · ошибок: 0 · новых: 350$/);
  assert.equal(await ev(`document.getElementById('recall-first').offsetParent !== null`), true);
  await shot(`${theme}-smart-start`, 390, 844);
  await start("smart");
  await tap('.answer-btn[data-correct="false"]');
  v = await view();
  assert.deepEqual([v.feedback, v.next, v.n, v.timer], ["Неправильно.", true, 41, "∞"], "повтор через 5 вопросов добавлен молча");
  assert.ok(await js(`() => state.questions.findIndex(q => q.reask) >= 6`));
  await shot(`${theme}-smart-wrong`, 390, 844);
  await doubleTap("#next-btn");
  v = await view();
  assert.deepEqual([v.i, v.answered], [1, false]);
  await ev(`state.questionShownAt -= 170000`); // очень долгий верный ответ
  await tap('.answer-btn[data-correct="true"]');
  v = await view();
  assert.deepEqual([v.feedback, v.next, v.n], ["Правильно!", true, 41], "медленный верный ответ не переспрашивается");
  await shot(`${theme}-smart-right`, 390, 844);
  await ev(`elements.nextBtn.click()`);
  const smart = await finish("i => i % 4 > 0 || state.questions[i].reask");
  assert.deepEqual([smart.texts, smart.blocked], [["Неправильно.", "Правильно!"], []]);
  await shot(`${theme}-smart-results`, 390, 844);
  assert.match(await ev(`document.getElementById("score-label").textContent`), /^% верных в тренировке · охвачено 40 из 350$/);
  assert.ok(!smart.texts.some(t => BAD.test(t)));
  // второй подход через 5 минут: ошибки умного режима доступны обычному
  const s1 = await stored("tiad"), failed = Object.keys(s1).filter(k => s1[k].err);
  await setClock(Math.max(...Object.values(s1).map(m => m.last)) + 5 * 60000);
  await start("smart");
  assert.equal((await view()).n, 40);
  await ev(`exitQuiz(); document.getElementById('mode-smart').click(); document.getElementById('recall-first').checked = true`);
  await tap("#start-btn"); await sleep(300);
  assert.equal(await ev(`elements.answersContainer.classList.contains('hidden') && !elements.revealBtn.classList.contains('hidden')`), true);
  await ev(`exitQuiz(); document.getElementById('recall-first').checked = false`);
  await start("normal");
  assert.ok(await js(`() => ${JSON.stringify(failed)}.includes(questionKey(state.questions[0]))`));
  await finish();
  assert.deepEqual(errors, []);

  // ---------- обновление с main и откат ----------
  const sound = p => Object.values(p).every(m => [m.S, m.D, m.last].every(Number.isFinite));
  const pick = p => Object.fromEntries(Object.entries(p).map(([k, { S, D, last, wrong }]) => [k, { S, D, last, wrong }]));
  await ev(`localStorage.removeItem('progress:tiad'); localStorage.removeItem('rechecks:tiad')`);
  fromMain = () => true;
  await open();
  assert.equal(await ev(`document.querySelector('.version-tag').textContent`), "v2.10");
  await start("smart");
  await ev(`(() => { while (document.getElementById('quiz-screen').classList.contains('active')) { const q = state.questions[state.currentIndex];
    document.querySelector('.answer-btn[data-correct="' + Boolean(q.reask || state.currentIndex % 3) + '"]').click(); elements.nextBtn.disabled = false; elements.nextBtn.click(); } })()`);
  const old = await stored("tiad");
  assert.equal(Object.keys(old).length, 40);
  fromMain = () => false;
  await setClock("2026-12-22T15:00");
  await open();
  assert.equal(await ev(`document.querySelector('.version-tag').textContent`), "v2.18");
  assert.deepEqual(await stored("tiad"), old, "открытие новой версии прогресс не меняет");
  await start("normal"); await finish("i => i % 2 > 0");
  await start("smart"); await finish("i => i % 2 > 0 || state.questions[i].reask");
  const fresh = await stored("tiad");
  assert.ok(sound(fresh) && Object.keys(old).every(k => fresh[k]));
  fromMain = () => true;
  await open();
  assert.deepEqual(pick(await ev(`loadProgress('tiad')`)), pick(fresh), "main читает всё");
  await ev(`document.getElementById('mode-smart').click()`);
  assert.match(await ev(`document.getElementById('smart-hint').textContent`), /≈\d+ из 100 .* новых: \d+$/);
  await start("smart");
  assert.equal((await view()).n, 40);
  await ev(`document.querySelector('.answer-btn[data-correct="true"]').click()`);
  assert.ok(sound(await stored("tiad")) && Object.keys(await stored("tiad")).length >= Object.keys(fresh).length);
  assert.deepEqual(errors, []);

  // часы перевели назад между показом и ответом: в журнал не уходит отрицательное время
  fromMain = () => false;
  await open();
  for (const mode of ["normal", "smart"]) {
    await start(mode);
    const log = await js(`() => { window.__sent.length = 0; state.questionShownAt = Date.now() + 3600000; document.querySelector('.answer-btn').click();
      return window.__sent.filter(x => /^reviewLog/.test(x.path)).map(x => x.value); }`);
    assert.equal(log.length, 1);
    assert.equal("ms" in log[0], false);
    await ev(`exitQuiz()`);
  }

  // старый index.html (и styles.css) из кеша с новыми скриптами
  for (const cached of [["index.html"], ["index.html", "styles.css"]]) for (const mode of ["normal", "smart", "all"]) {
    fromMain = f => cached.includes(f);
    await open();
    await ev(`subjects.tiad.questions = subjects.tiad.questions.slice(0, 5); window.__sent.length = 0`);
    await start(mode);
    await finish("i => i > 0");
    assert.equal((await view()).screen, "results-screen");
    assert.equal(await ev(`document.getElementById('final-score').textContent`), "80", mode);
    assert.ok(await ev(`window.__sent.some(x => x.via === 'fetch' && /80/.test(x.body))`), "итог отправлен (в заглушку)");
  }
  assert.deepEqual(errors, []);

  // Firebase SDK не загрузился: старт, ответ, итоги, смена имени
  fromMain = () => false;
  await ev(`localStorage.setItem('__noFirebase', '1')`);
  await open();
  assert.equal(await ev(`typeof window.firebase`), "undefined");
  await ev(`subjects.tiad.questions = subjects.tiad.questions.slice(0, 5)`);
  for (const mode of ["normal", "smart"]) {
    await start(mode);
    await finish();
    assert.equal(await ev(`document.getElementById('final-score').textContent`), "100");
  }
  await shot(`${theme}-no-firebase-results`, 390, 844);
  assert.deepEqual(errors, []);
  assert.ok(!attempts.some(h => /firebaseio|firebasedatabase|discord/.test(h)), "наружу: " + attempts);
  console.log("modes OK", theme);
} finally {
  close();
  server.close();
}
