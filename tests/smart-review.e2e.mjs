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
// answers the current quiz: correct on even question index, wrong on odd; returns texts answered wrong
const runQuiz = async (allCorrect = false) => ev(`(() => {
  const wrong = []; let i = 0;
  while (document.getElementById('quiz-screen').classList.contains('active')) {
    const q = document.getElementById('question-text').textContent;
    const ok = ${allCorrect} || i % 2 === 0;
    const btn = [...document.querySelectorAll('#answers-container .answer-btn')].find(b => b.dataset.correct === (ok ? 'true' : 'false'));
    btn.click(); if (!ok) wrong.push(q);
    document.getElementById('next-btn').click(); i++;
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
assert.equal(hint0, `Ошибок: 0 · пора повторить: 0 · новых: ${unique}`);
await shot('smart-start', 390, 844);

// attempt 1: 40 fresh questions, 20 right / 20 wrong
await ev(`document.getElementById('start-btn').click()`); await sleep(300);
const wrong1 = await runQuiz();
assert.equal(wrong1.length, 20);
const retryText = await ev(`document.getElementById('retry-wrong-btn').textContent`);
assert.equal(retryText, 'Повторить ошибки (20)');
assert.equal(await ev(`document.getElementById('retry-wrong-btn').classList.contains('hidden')`), false);
await shot('results-retry', 390, 844);
let p = await progress();
const entries = Object.values(p);
assert.equal(entries.length, 40);
assert.equal(entries.filter(e => e.box === 0).length, 20);
const right = entries.filter(e => e.box === 1);
assert.equal(right.length, 20);
assert.ok(right.every(e => Math.abs(e.due - Date.now() - 30 * 60000) < 120000), 'correct answers due in ~30 min');

// retry mistakes: exactly the 20 wrong questions, all answered correctly now
await ev(`document.getElementById('retry-wrong-btn').click()`); await sleep(300);
assert.equal(await ev(`document.getElementById('total-questions').textContent`), '20');
assert.equal(await ev(`document.getElementById('timer').textContent`), '∞');
const retryQs = await ev(`state.questions.map(q => q.question)`);
assert.deepEqual([...retryQs].sort(), [...wrong1].sort());
await runQuiz(true);
assert.equal(await ev(`document.getElementById('retry-wrong-btn').classList.contains('hidden')`), true);
p = await progress();
assert.equal(Object.values(p).filter(e => e.box === 0).length, 0);

// make one remembered question due, one stays wrong → next smart quiz must include them
const [dueQ, wrongQ] = Object.keys(p);
await ev(`(() => { const p = JSON.parse(localStorage.getItem('progress:javascript'));
  p[${JSON.stringify(dueQ)}].due = Date.now() - 1000; p[${JSON.stringify(wrongQ)}] = { box: 0, due: Date.now() };
  localStorage.setItem('progress:javascript', JSON.stringify(p)); })()`);
await ev(`document.getElementById('choose-subject-btn').click()`); await sleep(300);
await ev(`showScreen('start')`);
const hint1 = await ev(`document.getElementById('smart-hint').textContent`);
assert.match(hint1, new RegExp(`^Ошибок: 1 · пора повторить: 1 · новых: ${unique - 40} · следующий повтор в \\d\\d:\\d\\d$`));
await ev(`closeSubjectSheet && closeSubjectSheet()`).catch(() => {});
await ev(`document.getElementById('start-btn').click()`); await sleep(300);
const smartQs = await ev(`state.questions.map(questionKey)`);
assert.equal(smartQs.length, 40);
assert.equal(new Set(smartQs).size, 40, 'no duplicates in smart quiz');
assert.ok(smartQs.includes(dueQ) && smartQs.includes(wrongQ), 'due + mistake included');
const seen = new Set(Object.keys(p));
assert.equal(smartQs.filter(q => seen.has(q)).length, 2, 'others are new');

assert.deepEqual(errors, []);
console.log('ALL OK', { hint0, hint1, retryText });
ws.close(); chrome.kill();
