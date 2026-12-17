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
    state.questionShownAt = Date.now() - (2000 + questionChars(state.questions[state.currentIndex]) * 40); // обычный темп
    const btn = [...document.querySelectorAll('#answers-container .answer-btn')].find(b => b.dataset.correct === (ok ? 'true' : 'false'));
    btn.click(); if (!ok) wrong.push(q);
    const next = document.getElementById('next-btn'); next.disabled = false; // skip the pause after a mistake
    next.click(); if (!reask) i++;
  }
  return wrong; })()`);
const progress = () => ev(`JSON.parse(localStorage.getItem('progress:javascript') || '{}')`);

await cdp('Runtime.enable'); await cdp('Page.enable');
await cdp('Page.navigate', { url: 'file://' + page }); await sleep(1500);
const examDay = new Date(Date.now() + 2 * 86400000).toLocaleDateString('sv'); // YYYY-MM-DD через 2 дня
await ev(`localStorage.setItem('userName','Тест'); localStorage.setItem('userId','user_test'); localStorage.setItem('selectedSubject','javascript');
  localStorage.setItem('noStats','1'); localStorage.setItem('examDate:javascript','${examDay}')`); // тест не пишет в общую статистику
await cdp('Page.reload'); await sleep(2000);
await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });

// pure model checks (FSRS-6 with default parameters)
const m = await ev(`(() => {
  const prior = { p: 0.5, d: 5.5 }, now = Date.now();
  const S0 = FSRS_PARAMS[2], D0 = initD(3);
  return {
    r90: recallProb({ S: 5, last: now }, now + 5 * DAY),
    first: nextMemory(undefined, 'good', now, prior),
    sameDay: nextMemory({ S: S0, D: D0, last: now - 60000 }, 'good', now, prior).S,
    onTime: nextMemory({ S: S0, D: D0, last: now - S0 * DAY }, 'good', now, prior).S,
    hard: nextMemory({ S: S0, D: D0, last: now - S0 * DAY }, 'hard', now, prior).S,
    lapse: nextMemory({ S: 10, D: 5, last: now - 10 * DAY }, 'again', now, prior, true),
    migrated: [memoryOf({ box: 0, due: 1000 }), memoryOf({ box: 2, due: now }), memoryOf({ s: 12, d: 6, last: 5, wrong: false })],
    gainFresh: reviewGain(undefined, now, now + 48 * HOUR, prior),
    gainMistakeNextDay: reviewGain({ S: 0.04, D: 8, last: now - 26 * HOUR, wrong: true }, now, now + 48 * HOUR, prior),
    gainJustLearned: reviewGain({ S: S0, D: D0, last: now - 60000 }, now, now + 48 * HOUR, prior),
    gainStrong: reviewGain({ S: 30, D: 3, last: now - HOUR }, now, now + 48 * HOUR, prior),
  }; })()`);
assert.ok(Math.abs(m.r90 - 0.9) < 1e-9, 'R = 90% after S days');
assert.equal(m.first.S, 2.3065); assert.ok(Math.abs(m.first.D - 2.118) < 0.01, 'FSRS initial S and D for Good');
assert.equal(m.sameDay, 2.3065, 'same-day Good never lowers S and barely raises it');
assert.ok(m.onTime > 10 && m.onTime < 13, 'on-time Good ≈ ×5 (with the guess correction)');
assert.ok(m.hard > 2.3065 && m.hard < m.onTime, 'Hard grows S less');
assert.ok(Math.abs(m.lapse.S - 0.6965) < 0.01 && m.lapse.wrong && Math.abs(m.lapse.D - 8.342) < 0.01, JSON.stringify(m.lapse));
assert.deepEqual(m.migrated[0], { S: 1 / 24, D: 5, last: 1000, wrong: true });
assert.equal(m.migrated[1].S, 1); assert.equal(m.migrated[2].S, 0.5);
assert.ok(m.gainFresh > m.gainMistakeNextDay && m.gainMistakeNextDay > m.gainJustLearned && m.gainMistakeNextDay > m.gainStrong, JSON.stringify(m));

await ev(`document.getElementById('mode-smart').click()`);
const hint0 = await ev(`document.getElementById('smart-hint').textContent`);
const unique = await ev(`new Set(getSubjectQuestionsPool('javascript').map(questionKey)).size`);
assert.ok(unique < 420);
assert.match(hint0, new RegExp(`^Прогноз на экзамене \\d+ \\S+: ≈20 из 100 · помните к нему: 0 из ${unique} · ошибок: 0 · новых: ${unique}$`));
assert.equal(await ev(`document.getElementById('exam-date').value`), examDay);
await shot('smart-start', 390, 844);

// attempt 1: 40 fresh questions, 20 right / 20 wrong (confident errors), each mistake fixed on its re-ask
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
const fixed = entries.filter(e => e.S < 1);
assert.equal(fixed.length, 20);
assert.ok(fixed.every(e => e.S > 0.12 && e.S < 0.14 && !e.wrong), 'confident mistake → S/2, then same-day Good on the re-ask');
assert.equal(entries.filter(e => e.S === 2.3065 && !e.wrong).length, 20, 'confident correct → FSRS initial S 2.3 days');

// retry mistakes right away: exactly the 20 wrong questions; answering them so early barely moves S
await ev(`document.getElementById('retry-wrong-btn').click()`); await sleep(300);
assert.equal(await ev(`document.getElementById('total-questions').textContent`), '20');
const retryQs = await ev(`state.questions.map(q => q.question)`);
assert.deepEqual([...retryQs].sort(), [...wrong1].sort());
await runQuiz(true);
assert.equal(await ev(`document.getElementById('retry-wrong-btn').classList.contains('hidden')`), true);
p = await progress();
assert.ok(Object.values(p).filter(e => e.S < 1).every(e => e.S < 0.2), 'same-day correct answers barely grow S');

// a mistake from yesterday, a question at 90%, one strongly learned. With 120 unseen questions left,
// FSRS says seeing new ones is worth most (unseen = 0% remembered), so the quiz is all new; the strong one never comes
const [dueQ, wrongQ, strongQ] = Object.keys(p);
await ev(`(() => { const p = JSON.parse(localStorage.getItem('progress:javascript')); const now = Date.now();
  p[${JSON.stringify(dueQ)}] = { S: 1, D: 5, last: now - DAY, wrong: false };
  p[${JSON.stringify(wrongQ)}] = { S: 0.04, D: 8, last: now - 26 * HOUR, wrong: true };
  p[${JSON.stringify(strongQ)}] = { S: 30, D: 2, last: now - HOUR, wrong: false };
  localStorage.setItem('progress:javascript', JSON.stringify(p)); })()`);
await ev(`document.getElementById('choose-subject-btn').click()`); await sleep(300);
await ev(`showScreen('start')`);
const hint1 = await ev(`document.getElementById('smart-hint').textContent`);
assert.match(hint1, new RegExp(`^Прогноз на экзамене \\d+ \\S+: ≈\\d+ из 100 · помните к нему: [1-9]\\d* из ${unique} · ошибок: 1 · новых: ${unique - 40}$`));
await ev(`closeSubjectSheet && closeSubjectSheet()`).catch(() => {});
await ev(`document.getElementById('start-btn').click()`); await sleep(300);
const smartQs = await ev(`state.questions.map(questionKey)`);
assert.equal(smartQs.length, 40);
assert.equal(new Set(smartQs).size, 40, 'no duplicates in smart quiz');
assert.ok(!smartQs.includes(strongQ), 'strongly learned question skipped');
const seen = new Set(Object.keys(p));
assert.equal(smartQs.filter(q => seen.has(q)).length, 0, 'all new while unseen questions remain');

// very slow correct answer = a guess: S back to 1 h, re-asked in this attempt, still scores
// (no button any more: a correct answer after > 4× the usual time counts as a guess)
const guessKey = await ev(`(() => { const q = state.questions[state.currentIndex];
  state.questionShownAt = Date.now() - Math.min(170000, 5 * (3000 + questionChars(q) * 60));
  document.querySelector('#answers-container .answer-btn[data-correct="true"]').click();
  return questionKey(state.questions[state.currentIndex]); })()`);
const guessed = (await progress())[guessKey];
assert.ok(guessed.wrong && guessed.S === 0.212, JSON.stringify(guessed));
assert.equal(await ev(`state.questions.length`), 41);
assert.equal(await ev(`state.questions[6].reask && questionKey(state.questions[6])`), guessKey);
assert.equal(await ev(`document.getElementById('current-score').textContent`), '1', 'a guessed answer still scores');

// «Сначала вспомнить»: options hidden until the button, setting remembered
await ev(`document.getElementById('recall-first').click(); renderQuestion()`);
assert.equal(await ev(`localStorage.getItem('recallFirst')`), '1');
assert.equal(await ev(`document.getElementById('answers-container').classList.contains('hidden')`), true);
await shot('recall-first', 390, 844);
await ev(`document.getElementById('reveal-btn').click()`);
assert.equal(await ev(`document.getElementById('answers-container').classList.contains('hidden')`), false);
assert.equal(await ev(`document.getElementById('reveal-btn').classList.contains('hidden')`), true);
// confidence from answer time: 200 chars → skim < 6 s, norm 15 s; personal norm = median of the last answers
const speeds = await ev(`(() => { const q = { question: 'x'.repeat(100), answers: [{ text: 'y'.repeat(100) }] };
  return [3000, 10000, 40000, 70000, 200000].map(ms => answerSpeed(q, ms, 1)).concat(answerSpeed(q, 40000, 2), answerSpeed(q, 4000, 1, true)); })()`);
assert.deepEqual(speeds, ['skim', 'normal', 'slow', 'doubt', 'distracted', 'normal', 'normal']);
assert.equal(await ev(`(() => { localStorage.setItem('answerPace', JSON.stringify([0.5, 0.7, 0.6, 0.9, 0.4, 0.8, 0.6, 0.5, 0.7, 0.6])); return personalPace(); })()`), 0.6);
assert.equal(await ev(`(() => { localStorage.setItem('answerPace', '[0.3]'); return personalPace(); })()`), 1, 'too few answers → norm 1');

// exam date from settings: stored per subject, an empty date means «not set»
await ev(`(() => { const i = document.getElementById('exam-date'); i.value = ''; i.dispatchEvent(new Event('change')); })()`);
assert.equal(await ev(`localStorage.getItem('examDate:javascript')`), '');
assert.equal(await ev(`examTime('javascript')`), null);
assert.match(await ev(`document.getElementById('smart-hint').textContent`), /^Прогноз через 3 дня \(дата экзамена не указана\)/);
assert.equal(await ev(`examDateValue('tiad')`), '2026-12-23');
assert.equal(await ev(`statsId(tiadQuestions[0])`), await ev(`statsId(tiadQuestions[0])`));
assert.equal(await ev(`questionPrior('nope', tiadQuestions[0]).p`), 0.5);

// HTML tags and angle brackets in answers/feedback must render literally as text (no HTML parsing / XSS)
const htmlRender = await ev(`(() => {
  const q182 = javascriptQuestions.find(q => q.id === 182);
  const q175 = javascriptQuestions.find(q => q.id === 175);
  const qCpp = cppQuestions.find(q => q.id === 31);
  const qXss = { id: 9999, question: 'XSS <b>test</b>', answers: [
    { text: '<img src=x onerror="window.__xss=1">', isCorrect: true },
    { text: '<a><b> &amp; <!--', isCorrect: false }
  ] };
  const check = q => {
    initQuiz([q]);
    const btns = [...document.querySelectorAll('#answers-container .answer-btn')];
    return {
      question: document.getElementById('question-text').textContent,
      rendered: btns.map(b => b.querySelector('.answer-text')?.textContent ?? null).sort(),
      expected: q.answers.map(a => a.text).sort(),
      childEls: btns.map(b => b.querySelector('.answer-text')?.children.length ?? -1),
      indicators: btns.map(b => Boolean(b.querySelector('.answer-indicator'))),
    };
  };
  const results = { q182: check(q182), q175: check(q175), qCpp: check(qCpp), qXss: check(qXss) };
  showFeedback(false, 'Текст <script>window.__xss=2</script> & <b>tag</b>');
  results.feedbackText = document.getElementById('feedback').textContent.trim();
  results.feedbackScripts = document.getElementById('feedback').querySelectorAll('script, b').length;
  results.xss = Boolean(window.__xss);
  return results;
})()`);
for (const [label, r] of Object.entries({ q182: htmlRender.q182, q175: htmlRender.q175, qCpp: htmlRender.qCpp, qXss: htmlRender.qXss })) {
  assert.deepEqual(r.rendered, r.expected, `${label}: answer text must match literally`);
  assert.ok(r.childEls.every(n => n === 0), `${label}: answer-text must contain no parsed HTML child elements`);
  assert.ok(r.indicators.every(Boolean), `${label}: every answer button must keep its .answer-indicator`);
}
assert.equal(htmlRender.qXss.question, 'XSS <b>test</b>');
assert.equal(htmlRender.feedbackText, 'Текст <script>window.__xss=2</script> & <b>tag</b>');
assert.equal(htmlRender.feedbackScripts, 0);
assert.equal(htmlRender.xss, false);

// Every question across all banks with < or > renders verbatim in both question text/code and answers
const allBanksCheck = await ev(`(() => {
  let checked = 0;
  for (const [subj, data] of Object.entries(subjects)) {
    const pool = [...(data.questions || []), ...(data.questionsV2 || [])];
    for (const q of pool) {
      if (!q.question.includes('<') && !q.question.includes('>') && !q.answers.some(a => a.text.includes('<') || a.text.includes('>'))) continue;
      initQuiz([q]);
      const btns = [...document.querySelectorAll('#answers-container .answer-btn')];
      const rendered = btns.map(b => b.querySelector('.answer-text')?.textContent ?? null).sort();
      const expected = q.answers.map(a => a.text).sort();
      const noChildTags = btns.every(b => b.querySelector('.answer-text')?.children.length === 0);
      const hasIndicators = btns.every(b => Boolean(b.querySelector('.answer-indicator')));
      const qRendered = [document.getElementById('question-text').textContent, ...[...document.querySelectorAll('#question-code code span')].map(s => s.textContent)].join('\\n');
      if (JSON.stringify(rendered) !== JSON.stringify(expected) || !noChildTags || !hasIndicators || qRendered !== q.question) {
        return { failed: { subj, id: q.id, rendered, expected, noChildTags, hasIndicators } };
      }
      checked++;
    }
  }
  return { checked };
})()`);
assert.equal(allBanksCheck.failed, undefined, JSON.stringify(allBanksCheck.failed));
assert.ok(allBanksCheck.checked > 50, `expected >50 questions with angle brackets checked, got ${allBanksCheck.checked}`);

assert.deepEqual(errors, []);
console.log('ALL OK', { hint0, hint1, retryText });
ws.close(); chrome.kill();
