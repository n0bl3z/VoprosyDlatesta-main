// node tests/smart-review.e2e.mjs "$PWD/index.html" <tmp-dir> — headless Chromium check of smart mode + retry mistakes
import { spawn } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import assert from 'node:assert/strict';
const [, , page, out] = process.argv;
rmSync(out + '/profile2', { recursive: true, force: true });
const chrome = spawn('chromium', ['--headless', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=9334',
  '--user-data-dir=' + out + '/profile2', 'about:blank'], { stdio: 'ignore' });
process.on('exit', () => chrome.kill());
const sleep = ms => new Promise(r => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50 && !targets; i++) { await sleep(200); try { targets = await (await fetch('http://127.0.0.1:9334/json')).json(); } catch {} }
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pending = {}; const errors = [];
ws.onmessage = e => { const m = JSON.parse(e.data);
  if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
const cdp = (method, params = {}) => new Promise(r => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const ev = async expr => { const r = await cdp('Runtime.evaluate', { expression: expr, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(expr + ' -> ' + r.result.exceptionDetails.exception?.description); return r.result?.result?.value; };
const shot = async (name, w, h) => { await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  await sleep(400); const r = await cdp('Page.captureScreenshot'); writeFileSync(`${out}/${name}.png`, Buffer.from(r.result.data, 'base64')); };
// answers the current quiz: correct on even question index, wrong on odd, in-attempt re-asks always correct;
// returns texts answered wrong
const runQuiz = async (allCorrect = false) => ev(`(() => {
  const wrong = []; let i = 0;
  while (document.getElementById('quiz-screen').classList.contains('active')) {
    const q = document.getElementById('question-text').textContent;
    const reask = state.questions[state.currentIndex].reask;
    const ok = ${allCorrect} || reask || i % 2 === 0;
    const btn = [...document.querySelectorAll('#answers-container .answer-btn')].find(b => b.dataset.correct === (ok ? 'true' : 'false'));
    btn.click(); if (!ok) wrong.push(q);
    const next = document.getElementById('next-btn'); next.disabled = false; // skip the pause after a mistake
    next.click(); if (!reask) i++;
  }
  return wrong; })()`);
const progress = () => ev(`JSON.parse(localStorage.getItem('progress:javascript') || '{}')`);

await cdp('Runtime.enable'); await cdp('Page.enable');
await cdp('Page.navigate', { url: 'file://' + page }); await sleep(1500);
await ev(`localStorage.setItem('userName','Тест'); localStorage.setItem('userId','user_test'); localStorage.setItem('selectedSubject','javascript')`);
await cdp('Page.reload'); await sleep(2000);
await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });

await ev(`document.getElementById('mode-smart').click()`);
const hint0 = await ev(`document.getElementById('smart-hint').textContent`);
const unique = await ev(`new Set(getSubjectQuestionsPool('javascript').map(questionKey)).size`);
assert.ok(unique < 420);
assert.equal(hint0, `Выучено: 0 из ${unique} · ошибок: 0 · пора повторить: 0 · новых: ${unique}`);
await shot('smart-start', 390, 844);

// attempt 1: 40 fresh questions, 20 right / 20 wrong
await ev(`document.getElementById('start-btn').click()`); await sleep(300);
const wrong1 = await runQuiz();
assert.equal(wrong1.length, 20);
assert.equal(await ev(`state.questions.length`), 60, 'each mistake re-asked once in the same attempt');
assert.equal(await ev(`document.getElementById('correct-count').textContent`), '20', 're-asks do not change the score');
const retryText = await ev(`document.getElementById('retry-wrong-btn').textContent`);
assert.equal(retryText, 'Повторить ошибки (20)');
assert.equal(await ev(`document.getElementById('retry-wrong-btn').classList.contains('hidden')`), false);
await shot('results-retry', 390, 844);
let p = await progress();
const entries = Object.values(p);
assert.equal(entries.length, 40);
const fixed = entries.filter(e => e.box === 0);
assert.equal(fixed.length, 20);
assert.ok(fixed.every(e => Math.abs(e.due - Date.now() - 30 * 60000) < 120000), 'confident mistakes fixed in the attempt due in ~30 min');
const right = entries.filter(e => e.box === 1);
assert.equal(right.length, 20);
assert.ok(right.every(e => Math.abs(e.due - Date.now() - 300 * 60000) < 120000), 'confident correct answers due in ~5 h');

// retry mistakes: exactly the 20 wrong questions, all answered correctly now (too early → schedule unchanged)
await ev(`document.getElementById('retry-wrong-btn').click()`); await sleep(300);
assert.equal(await ev(`document.getElementById('total-questions').textContent`), '20');
const retryQs = await ev(`state.questions.map(q => q.question)`);
assert.deepEqual([...retryQs].sort(), [...wrong1].sort());
await runQuiz(true);
assert.equal(await ev(`document.getElementById('retry-wrong-btn').classList.contains('hidden')`), true);
p = await progress();
assert.deepEqual(Object.values(p).filter(e => e.box === 0), fixed, 'early correct answers do not move the schedule');

// make one remembered question due, one stays wrong → next smart quiz must include them
const [dueQ, wrongQ] = Object.keys(p);
await ev(`(() => { const p = JSON.parse(localStorage.getItem('progress:javascript'));
  p[${JSON.stringify(dueQ)}] = { box: 1, due: Date.now() - 1000 }; p[${JSON.stringify(wrongQ)}] = { box: 0, due: Date.now() };
  localStorage.setItem('progress:javascript', JSON.stringify(p)); })()`);
await ev(`document.getElementById('choose-subject-btn').click()`); await sleep(300);
await ev(`showScreen('start')`);
const hint1 = await ev(`document.getElementById('smart-hint').textContent`);
assert.match(hint1, new RegExp(`^Выучено: 0 из ${unique} · ошибок: 1 · пора повторить: 1 · новых: ${unique - 40} · следующий повтор (\\d+ \\S+ в )?\\d\\d:\\d\\d$`));
await ev(`closeSubjectSheet && closeSubjectSheet()`).catch(() => {});
await ev(`document.getElementById('start-btn').click()`); await sleep(300);
const smartQs = await ev(`state.questions.map(questionKey)`);
assert.equal(smartQs.length, 40);
assert.equal(new Set(smartQs).size, 40, 'no duplicates in smart quiz');
assert.ok(smartQs.includes(dueQ) && smartQs.includes(wrongQ), 'due + mistake included');
const seen = new Set(Object.keys(p));
assert.equal(smartQs.filter(q => seen.has(q)).length, 2, 'others are new');

// «Не уверен» + correct answer = a guess: back to box 0 and re-asked in this attempt
const guessKey = await ev(`(() => { document.getElementById('unsure-btn').click();
  document.querySelector('#answers-container .answer-btn[data-correct="true"]').click();
  return questionKey(state.questions[state.currentIndex]); })()`);
assert.equal((await progress())[guessKey].box, 0);
assert.equal(await ev(`state.questions.length`), 41);
assert.equal(await ev(`state.questions[6].reask && questionKey(state.questions[6])`), guessKey);
assert.equal(await ev(`state.questions[6].confidentError`), false);
assert.equal(await ev(`document.getElementById('current-score').textContent`), '1', 'a guessed answer still scores');

// «Сначала вспомнить»: options hidden until the button, setting remembered
await ev(`document.getElementById('recall-first').click(); renderQuestion()`);
assert.equal(await ev(`localStorage.getItem('recallFirst')`), '1');
assert.equal(await ev(`document.getElementById('answers-container').classList.contains('hidden')`), true);
await shot('recall-first', 390, 844);
await ev(`document.getElementById('reveal-btn').click()`);
assert.equal(await ev(`document.getElementById('answers-container').classList.contains('hidden')`), false);
assert.equal(await ev(`document.getElementById('reveal-btn').classList.contains('hidden')`), true);
// slow answer = unsure: back in ~3 h (next visit), box does not grow
await ev(`state.wrongQuestions = []; recordAnswer(getSubjectQuestionsPool('javascript').find(q => questionKey(q) === ${JSON.stringify(dueQ)}), 'hard')`);
const hardEntry = (await progress())[dueQ];
assert.equal(hardEntry.box, 1);
assert.ok(Math.abs(hardEntry.due - Date.now() - 180 * 60000) < 120000);
assert.equal(await ev(`isSlowAnswer({ question: 'x'.repeat(100), answers: [{ text: 'y'.repeat(100) }] }, 60000)`), true);
assert.equal(await ev(`isSlowAnswer({ question: 'x'.repeat(100), answers: [{ text: 'y'.repeat(100) }] }, 10000)`), false);

assert.deepEqual(errors, []);
console.log('ALL OK', { hint0, hint1, retryText });
ws.close(); chrome.kill();
