// Usage: node parse_javascript.js [path/to/file.rtf]
// ТИАД 350: тот же формат; строки кода в вопросе сохраняются с переносами.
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

// Длинную строку кода переносим по запятым самого внешнего уровня скобок, где они есть:
// students = [{...}, {...}] → по элементу на строку. Строки в кавычках не трогаем.
function formatCodeLine(line) {
  if (line.length <= 60) return line;
  const stack = []; const commas = []; let quote = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if ('([{'.includes(c)) stack.push(i);
    else if (')]}'.includes(c)) stack.pop();
    else if (c === ',' && stack.length) commas.push({ i, depth: stack.length, open: stack[stack.length - 1] });
  }
  if (!commas.length) return line;
  const depth = Math.min(...commas.map(c => c.depth));
  const top = commas.filter(c => c.depth === depth);
  const open = top[0].open;
  if (top.some(c => c.open !== open)) return line; // запятые в разных скобках — оставляем как есть
  // закрывающая скобка этой группы
  let close = -1, d = 0; quote = null;
  for (let i = open; i < line.length && close < 0; i++) {
    const c = line[i];
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if ('([{'.includes(c)) d++;
    else if (')]}'.includes(c) && --d === 0) close = i;
  }
  if (line.length - close > 2) return line; // скобка не в конце строки (…).loc[…] — перенос только запутает
  const cuts = [open, ...top.map(c => c.i), close];
  const items = cuts.slice(1).map((end, k) => line.slice(cuts[k] + 1, end).trim());
  return line.slice(0, open + 1) + '\n' + items.map(s => '    ' + s).join(',\n') + '\n' + line.slice(close);
}

function parseQuestions(text) {
  const questions = [];
  let cur = null;
  let last = null; // where continuation lines go
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('#####')) {
      cur = { id: questions.length + 1, question: line.slice(5).trim().replace(/\s+/g, ' '), answers: [] };
      questions.push(cur);
      last = 'q';
    } else if (line.startsWith('?????') && cur) {
      cur.answers.push({ text: line.slice(5).trim().replace(/\s+/g, ' '), isCorrect: cur.answers.length === 0 });
      last = 'a';
    } else if (cur && last === 'q') {
      cur.question += '\n' + formatCodeLine(line);
    } else if (cur && last === 'a') {
      cur.answers[cur.answers.length - 1].text += ' ' + line;
    }
  }
  return questions.filter(q => q.answers.length > 1);
}

const src = process.argv[2] || 'ТИАД 350.rtf';
const questions = parseQuestions(rtfToText(fs.readFileSync(src, 'latin1')));
console.assert(questions.length === 350 && questions.every(q => q.answers.length === 5), 'expected 350 questions with 5 answers');

fs.writeFileSync('tiad_questions.js',
  `// Parsed ${questions.length} questions for ТИАД\nconst tiadQuestions = ${JSON.stringify(questions, null, 2)};\n`, 'utf8');
console.log(`Done! Parsed ${questions.length} questions.`);
