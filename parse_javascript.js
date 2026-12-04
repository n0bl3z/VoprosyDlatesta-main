// Usage: node parse_javascript.js [path/to/file.rtf]
// RTF format: "#####" starts a question, "?????" starts an answer; the FIRST answer is always correct.
const fs = require('fs');

const SKIP_DESTS = new Set(['fonttbl', 'colortbl', 'stylesheet', 'info', 'pict', 'listtable',
  'listoverridetable', 'rsidtbl', 'header', 'footer', 'headerl', 'headerr', 'footerl', 'footerr',
  'object', 'latentstyles', 'themedata', 'colorschememapping', 'datastore', 'xmlnstbl', 'generator']);

function rtfToText(rtf) {
  const cp1251 = new TextDecoder('windows-1251');
  let out = '';
  let bytes = [];
  const flush = () => { if (bytes.length) { out += cp1251.decode(Uint8Array.from(bytes)); bytes = []; } };
  const stack = [];
  let skip = false, uc = 1, pendingSkip = 0, i = 0;

  while (i < rtf.length) {
    const c = rtf[i];
    if (c === '{') { stack.push({ skip, uc }); i++; continue; }
    if (c === '}') { ({ skip, uc } = stack.pop() || { skip: false, uc: 1 }); i++; continue; }
    if (c === '\r' || c === '\n') { i++; continue; }
    if (c !== '\\') {
      if (pendingSkip > 0) pendingSkip--; else if (!skip) { flush(); out += c; }
      i++; continue;
    }
    const n = rtf[i + 1];
    if (n === "'") {
      const b = parseInt(rtf.substr(i + 2, 2), 16);
      i += 4;
      if (pendingSkip > 0) pendingSkip--; else if (!skip) bytes.push(b);
      continue;
    }
    if (n === '*') { skip = true; i += 2; continue; }
    if (n === '\\' || n === '{' || n === '}') { if (!skip) { flush(); out += n; } i += 2; continue; }
    const m = /^\\([a-zA-Z]+)(-?\d+)? ?/.exec(rtf.slice(i, i + 40));
    if (!m) { i += 2; continue; }
    i += m[0].length;
    const [, word, arg] = m;
    if (SKIP_DESTS.has(word)) { skip = true; continue; }
    if (skip) continue;
    if (word === 'uc') uc = +arg;
    else if (word === 'u') { flush(); out += String.fromCharCode((+arg + 65536) % 65536); pendingSkip = uc; }
    else if (word === 'par' || word === 'line' || word === 'row') { flush(); out += '\n'; }
    else if (word === 'tab' || word === 'cell') { flush(); out += ' '; }
  }
  flush();
  return out;
}

function parseQuestions(text) {
  const questions = [];
  let cur = null;
  let last = null; // where continuation lines go
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\s+/g, ' ').trim();
    if (!line) continue;
    if (line.startsWith('#####')) {
      cur = { id: questions.length + 1, question: line.slice(5).trim(), answers: [] };
      questions.push(cur);
      last = 'q';
    } else if (line.startsWith('?????') && cur) {
      cur.answers.push({ text: line.slice(5).trim(), isCorrect: cur.answers.length === 0 });
      last = 'a';
    } else if (cur && last === 'q') {
      cur.question += ' ' + line;
    } else if (cur && last === 'a') {
      cur.answers[cur.answers.length - 1].text += ' ' + line;
    }
  }
  return questions.filter(q => q.answers.length > 1);
}

const src = process.argv[2] || 'Ramina-JavaScript-qqq.rtf';
const questions = parseQuestions(rtfToText(fs.readFileSync(src, 'latin1')));
console.assert(questions.every(q => q.answers.filter(a => a.isCorrect).length === 1), 'each question must have exactly 1 correct answer');

fs.writeFileSync('javascript_questions.js',
  `// Parsed ${questions.length} questions for JavaScript\nconst javascriptQuestions = ${JSON.stringify(questions, null, 2)};\n`, 'utf8');
fs.writeFileSync('JavaScript ответы.txt',
  questions.map(q => `${q.id}. ${q.question}\n   ✔ ${q.answers[0].text}`).join('\n\n') + '\n', 'utf8');
console.log(`Done! Parsed ${questions.length} questions.`);
