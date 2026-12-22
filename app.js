/**
 * Приложение теста для самооценивания
 * Умное повторение по 40 вопросов (или все вопросы) без таймера, подсчёт баллов
 * Поддержка вопросов с несколькими правильными ответами
 * Отправка результатов в Discord
 */

// ============================================
// Константы и состояние
// ============================================

const QUESTIONS_PER_TEST = 40;
const TIMER_MINUTES = 40;
const SUBJECT_STORAGE_KEY = 'selectedSubject';

// Discord Webhook URL — замените на свой
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1448693442514386994/fyU-avlQmlWIUOAMTb0VJt-Rg3hg9sLbogA6fPMNIcpyfwhKblps_IDn5Ri2sBVxvVk0';

// Проверка секретного доступа (обфускация)
const _k = atob('QXJ0ZW0yMjhTZWNyZXQ=');
function isSecretName(name) { return name === _k; }

// Предметы
const subjects = {
  hardware: {
    name: 'Аппаратное обеспечение',
    questions: typeof hardwareISR221Questions !== 'undefined' ? hardwareISR221Questions : []
  },
  innovation: {
    name: 'Инновационные технологии',
    questions: typeof innovationQuestionsNew !== 'undefined' ? innovationQuestionsNew : [],
    // v2 вопросы для секретного доступа
    questionsV2: typeof innovationQuestionsV2 !== 'undefined' ? innovationQuestionsV2 : []
  },
  cpp: {
    name: 'Основы C++',
    questions: typeof cppQuestions !== 'undefined' ? cppQuestions : []
  },
  winapi: {
    name: 'WinAPI',
    questions: typeof winapiQuestions !== 'undefined' ? winapiQuestions : []
  },
  javascript: {
    name: 'JavaScript',
    examDate: '2026-12-18',
    questions: typeof javascriptQuestions !== 'undefined' ? javascriptQuestions : []
  },
  tiad: {
    name: 'Технологии интеллектуального анализа данных',
    examDate: '2026-12-23',
    questions: typeof tiadQuestions !== 'undefined' ? tiadQuestions : []
  }
};

const state = {
  questions: [],
  currentIndex: 0,
  score: 0,
  answered: false,
  selectedAnswers: [],
  isMultiAnswer: false,
  timeRemaining: 0,
  timerInterval: null,
  startTime: null,
  userName: null,
  userId: null,
  isChangingName: false,
  selectedSubject: 'hardware',
  isQuizActive: false,
  isSecretMode: false,
  quizMode: 'normal' // 'normal' = 40 случайных вопросов с таймером, 'all' = все вопросы без таймера, 'smart' = умное повторение
};

// Безопасная работа с localStorage
function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    // Игнорируем недоступность хранилища
  }
}

// Склонение существительных в русском языке
function pluralizeRu(count, one, few, many) {
  const mod100 = Math.abs(count) % 100;
  const mod10 = mod100 % 10;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

// Получение актуального пула вопросов предмета (с учётом секретного режима)
function getSubjectQuestionsPool(subjectKey) {
  const subject = subjects[subjectKey];
  if (!subject) return [];
  if (state.isSecretMode && subjectKey === 'innovation' && subject.questionsV2?.length > 0) {
    return uniqueQuestions(shuffleArray(subject.questionsV2));
  }
  // В банках есть копии одного вопроса (в JavaScript 420 записей, уникальных 160), иногда с другими
  // неверными вариантами: берём одну случайную копию, чтобы вопрос не повторялся, а варианты менялись
  return Array.isArray(subject.questions) ? uniqueQuestions(shuffleArray(subject.questions)) : [];
}

// ============================================
// Модель памяти — FSRS-6 (алгоритм Anki, github.com/open-spaced-repetition/py-fsrs)
// Шанс вспомнить через t дней: R = (1 + F·t/S)^(−w20), F подобран так, что R(S) = 90%.
// S — стабильность в днях (через сколько дней R упадёт до 90%), D — сложность 1–10.
// Формулы и 21 параметр — как в py-fsrs; параметры по умолчанию подобраны на огромной базе
// повторений Anki. После экзамена их можно пересчитать по нашему журналу: tools/fit_fsrs.py.
// Наши добавки для теста с 5 вариантами:
//   — рост S после верного ответа умножаем на P(знал | ответил верно) = R / (R + (1 − R) · 0.2);
//   — уверенная ошибка вдвое уменьшает S (такие ошибки чаще всплывают снова).
// Умное повторение собирает попытку из вопросов, повтор которых сильнее всего поднимет шанс ответить к экзамену,
// «40 вопросов» — по паузам (buildNormalQuiz). История ответов у них общая.
// ============================================

const FSRS_PARAMS = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
  1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const FSRS_DECAY = -FSRS_PARAMS[20];
const FSRS_FACTOR = Math.pow(0.9, 1 / FSRS_DECAY) - 1;
const GRADE = { again: 1, hard: 2, good: 3 }; // оценки FSRS; «легко» у нас нет
const DAY = 86400000;
const HOUR = 3600000;
const GUESS_P = 0.2; // угадать 1 из 5 вариантов
const PLAN_HORIZON_H = 72; // если экзамен дальше 3 дней или не задан, планируем на 3 дня вперёд
const REMEMBER_R = 0.8; // «помните к экзамену» — шанс вспомнить не ниже 80%
const REASK_GAP = 5; // ошибку переспрашиваем в этой же попытке не раньше чем через 5 других вопросов

// «40 вопросов»: вопрос — один раз за попытку, снова — после паузы. Правила под подготовку за день-два, не доказанный оптимум
const ERROR_PAUSE_MIN = 5; // после ошибки
const SUCCESS_PAUSE_MIN = 150; // экзамен сегодня или завтра: первый верный ответ проверяем через 2–3 часа…
const MORNING_H = 6; // …а после второго подряд — не раньше этого часа утра
const NIGHT_H = 8; // экзамен не скоро: пауза после верного ответа; ответ спустя столько часов исправляет ошибку сразу, раньше — нужны два подряд
const ERROR_SHARE_MIN = 0.1, ERROR_SHARE_MAX = 0.3; // доля ошибок в попытке: чем хуже держатся исправления, тем больше
const RECHECKS = 20; // по скольким последним проверкам ошибок после паузы об этом судим
const DUE_R = 0.9; // пора повторить: шанс вспомнить ниже 90% сейчас или на экзамене, если он сегодня или завтра

// Уверенность по времени ответа — вместо кнопки «Не уверен», которую забывают нажимать.
// Время мерим не в секундах, а в долях «нормы» для этого вопроса: 3 с + чтение текста со скоростью ~17 знаков/с
// (вопрос с кодом на 300 знаков и вопрос на 40 знаков читаются по-разному).
// Свою норму у каждого — медиана этих долей по последним 30 верным ответам (кто-то читает быстрее).
//   до 2 своих норм, в том числе очень быстро, — уверенно → 'good';
//   2–4 нормы — долго думал → 'hard';
//   больше 4 норм — сомневался и, скорее всего, угадал → 'again' (верный ответ в этой попытке не переспрашиваем);
//   дольше 3 минут — отвлёкся, время не учитываем → 'hard'.
const PACE_SAMPLES = 30;
const PACE_MIN_SAMPLES = 10; // пока ответов мало, норма = 1
const DISTRACTED_MS = 180000;

// В режиме «Сначала вспомнить» вопрос уже прочитан до кнопки: считаем время с показа вариантов и только их текст
const questionChars = (q, answersOnly = false) => (answersOnly ? 0 : q.question.length) + q.answers.reduce((n, a) => n + a.text.length, 0);

function personalPace() {
  let paces;
  try { paces = JSON.parse(storageGet('answerPace')) || []; } catch (e) { paces = []; }
  if (paces.length < PACE_MIN_SAMPLES) return 1;
  const sorted = [...paces].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function rememberPace(pace) {
  let paces;
  try { paces = JSON.parse(storageGet('answerPace')) || []; } catch (e) { paces = []; }
  storageSet('answerPace', JSON.stringify([...paces, pace].slice(-PACE_SAMPLES)));
}

// 'normal' | 'slow' | 'doubt' | 'distracted'
function answerSpeed(question, ms, norm = personalPace(), answersOnly = false) {
  const chars = questionChars(question, answersOnly);
  if (ms > DISTRACTED_MS) return 'distracted';
  const pace = ms / (3000 + chars * 60) / norm;
  return pace <= 2 ? 'normal' : pace <= 4 ? 'slow' : 'doubt';
}

// В банках встречаются дубли текста (иногда с другим правильным ответом), поэтому ключ — текст + верные ответы
function questionKey(q) {
  return q.question + '\n' + q.answers.filter(a => a.isCorrect).map(a => a.text).join('|');
}

function progressStorageKey(subjectKey) {
  return 'progress:' + subjectKey;
}

// Прежние форматы → FSRS: { box, due } (лесенка интервалов) и { s: часы, d } (первая модель)
function memoryOf(entry) {
  if (!entry || entry.S) return entry;
  if (entry.s) return { S: entry.s / 24, D: entry.d, last: entry.last, wrong: entry.wrong };
  const s = entry.box ? [5, 24, 48, 96][Math.min(entry.box, 4) - 1] : 1;
  return { S: s / 24, D: 5, last: entry.box ? entry.due - s * HOUR : entry.due, wrong: !entry.box };
}

// { [ключ вопроса]: { S: дни, D: 1–10, last: timestamp, wrong: последний ответ был ошибкой } }
// и поля «40 вопросов» (withPause): err — время неисправленной ошибки или 0, ok — верных подряд, next — раньше не спрашиваем
function loadProgress(subjectKey) {
  try {
    const raw = JSON.parse(storageGet(progressStorageKey(subjectKey))) || {};
    for (const k in raw) raw[k] = memoryOf(raw[k]);
    return raw;
  } catch (e) {
    return {};
  }
}

const clampD = d => Math.min(10, Math.max(1, d));
const initD = g => FSRS_PARAMS[4] - Math.exp(FSRS_PARAMS[5] * (g - 1)) + 1;

// Шанс вспомнить ответ в момент at (без угадывания); вопрос без истории — 0
function recallProb(mem, at) {
  return mem ? Math.pow(1 + FSRS_FACTOR * Math.max(0, at - mem.last) / DAY / mem.S, FSRS_DECAY) : 0;
}

// Состояние памяти после ответа. grade: 'good' | 'hard' | 'again';
// prior — оценки по ответам всех (questionPrior): сдвигает стартовую сложность нового вопроса
function nextMemory(mem, grade, now, prior, confidentError = false) {
  const w = FSRS_PARAMS, g = GRADE[grade];
  let S, D;
  if (!mem) {
    S = w[g - 1];
    D = clampD(initD(g) + (prior.d - 5.5));
  } else {
    const days = Math.max(0, now - mem.last) / DAY;
    const r = recallProb(mem, now);
    if (days < 1) { // повтор в тот же день
      const k = Math.exp(w[17] * (g - 3 + w[18])) * Math.pow(mem.S, -w[19]);
      S = mem.S * (g >= 2 ? Math.max(1, k) : k);
    } else if (g === 1) {
      S = Math.min(w[11] * Math.pow(mem.D, -w[12]) * (Math.pow(mem.S + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]),
        mem.S / Math.exp(w[17] * w[18]));
    } else {
      const knew = r / (r + (1 - r) * GUESS_P);
      S = mem.S * (1 + Math.exp(w[8]) * (11 - mem.D) * Math.pow(mem.S, -w[9]) * (Math.exp((1 - r) * w[10]) - 1)
        * (g === 2 ? w[15] : 1) * knew);
    }
    D = clampD(w[7] * initD(4) + (1 - w[7]) * (mem.D + (10 - mem.D) * (-w[6] * (g - 3)) / 9));
  }
  if (confidentError) S /= 2;
  return { S: Math.max(0.001, S), D, last: now, wrong: g === 1 };
}

// Насколько вырастет шанс вспомнить к моменту target, если спросить вопрос сейчас
function reviewGain(mem, now, target, prior) {
  const pNow = mem ? recallProb(mem, now) : prior.p;
  return pNow * recallProb(nextMemory(mem, 'good', now, prior), target)
    + (1 - pNow) * recallProb(nextMemory(mem, 'again', now, prior), target)
    - recallProb(mem, target);
}

// ============================================
// Дата экзамена: из настроек (localStorage) или по умолчанию из subjects
// ============================================

function examDateValue(subjectKey) {
  return storageGet('examDate:' + subjectKey) ?? subjects[subjectKey]?.examDate ?? '';
}

// ============================================
// Общая сложность вопросов: анонимные счётчики первых ответов всех пользователей
// questionStats/<предмет>/<хеш вопроса> = { n: ответили впервые, wrong: из них ошиблись или не были уверены }
// ============================================

const questionStats = {};

function firebaseDb() {
  try { return typeof database !== 'undefined' ? database : null; } catch (e) { return null; } // Firebase мог не загрузиться
}

// Короткий стабильный ключ вопроса для Firebase (cyrb53)
function statsId(q) {
  const str = questionKey(q);
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

function loadQuestionStats(subjectKey) {
  const db = firebaseDb();
  if (!db || questionStats[subjectKey]) return;
  questionStats[subjectKey] = {};
  db.ref('questionStats/' + subjectKey).once('value')
    .then(snap => { questionStats[subjectKey] = snap.val() || {}; updateStartInfo(); })
    .catch(() => {});
}

function sendQuestionStat(subjectKey, q, wrong) {
  const db = firebaseDb();
  if (!db || storageGet('noStats') === '1') return;
  const inc = firebase.database.ServerValue.increment;
  db.ref(`questionStats/${subjectKey}/${statsId(q)}`).update({ n: inc(1), wrong: inc(wrong ? 1 : 0) }).catch(() => {});
}

// Анонимный журнал ответов для подбора параметров FSRS (tools/fit_fsrs.py):
// reviewLog/<предмет>/<push-id> = { a: случайный id браузера (не связан с именем), q: хеш вопроса, t: время, g: 1–3,
//   ms: время ответа, c: длина текста вопроса }
function anonId() {
  let id = storageGet('anonId');
  if (!id) {
    id = Math.random().toString(36).slice(2, 12);
    storageSet('anonId', id);
  }
  return id;
}

function sendReviewLog(subjectKey, q, grade, time, ms) {
  const db = firebaseDb();
  if (!db || storageGet('noStats') === '1') return;
  // ms и c (длина текста) — чтобы потом проверить по данным, насколько время ответа предсказывает память
  const entry = { a: anonId(), q: statsId(q), t: time, g: GRADE[grade], c: questionChars(q) };
  if (ms > 0) entry.ms = ms; // часы могли перевести назад
  db.ref('reviewLog/' + subjectKey).push(entry).catch(() => {});
}

// Стартовые оценки для вопроса без своей истории: шанс ответить верно и сложность (сглаживание Лапласа)
function questionPrior(subjectKey, q) {
  const st = questionStats[subjectKey]?.[statsId(q)];
  const wrongRate = ((st?.wrong || 0) + 1) / ((st?.n || 0) + 2);
  return { p: 1 - wrongRate, d: 1 + 9 * wrongRate };
}

// ============================================
// Ответы и сбор попытки
// ============================================

// grade: 'good' — уверенно верно, 'hard' — верно, но долго, 'again' — ошибка или верно наугад
function recordAnswer(question, grade, isCorrect, confidentError, ms) {
  const original = question.original || question;
  if (!isCorrect && !state.wrongQuestions.includes(original)) state.wrongQuestions.push(original);
  const subjectKey = state.selectedSubject;
  const progress = loadProgress(subjectKey);
  const key = questionKey(question);
  const now = Date.now();
  if (!progress[key] && !question.reask) sendQuestionStat(subjectKey, question, grade === 'again');
  sendReviewLog(subjectKey, question, grade, now, ms);
  const memory = nextMemory(progress[key], grade, now, questionPrior(subjectKey, question), confidentError);
  progress[key] = withPause(progress[key], memory, isCorrect, now, subjectKey);
  storageSet(progressStorageKey(subjectKey), JSON.stringify(progress));
}

// ---------- «40 вопросов»: паузы и состав попытки ----------

// Конец дня экзамена (весь этот день экзамен ещё впереди), иначе null
function examDayEnd(subjectKey, now) {
  const t = new Date(`${examDateValue(subjectKey)}T23:59:59`).getTime();
  return t > now ? t : null;
}

// Конец дня экзамена, если он сегодня или завтра, иначе 0
function soonExam(subjectKey, now) {
  const exam = examDayEnd(subjectKey, now);
  return exam && exam - now < 2 * DAY ? exam : 0;
}

// Неисправленная ошибка. В записях без err её выдаёт S < 1: такой S бывает только после ошибок
const openError = mem => mem ? mem.err ?? (mem.wrong || mem.S < 1 ? mem.last : 0) : 0;

// Конец паузы после последнего ответа
function pauseEnd(mem, soon) {
  const { last, ok } = mem;
  if (ok === undefined ? openError(mem) : ok === 0) return last + ERROR_PAUSE_MIN * 60000;
  if (!soon) return last + NIGHT_H * HOUR;
  const check = last + SUCCESS_PAUSE_MIN * 60000;
  if (!(ok > 1)) return check;
  const morning = new Date(last); // ответ до MORNING_H — ещё прошлая ночь, её утро сегодня
  if (morning.getHours() >= MORNING_H) morning.setDate(morning.getDate() + 1);
  morning.setHours(MORNING_H, 0, 0, 0);
  return morning > soon ? check : Math.max(check, +morning); // в день экзамена следующего утра уже нет
}

// С какого времени вопрос пора спросить; приближение экзамена назначенный срок только сокращает
const availableAt = (mem, soon) => mem ? Math.min(mem.next ?? Infinity, pauseEnd(mem, soon)) : 0;

// Дописывает к памяти поля паузы. Верный ответ раньше срока (повтор внутри умной попытки, добор) — свежий след:
// ошибку не исправляет и срок не сдвигает
function withPause(before, memory, isCorrect, now, subjectKey) {
  const soon = soonExam(subjectKey, now), open = availableAt(before, soon), error = openError(before);
  if (isCorrect && now < open) return { ...memory, err: error, ok: before.ok, next: open };
  if (error && now >= open) {
    storageSet('rechecks:' + subjectKey, JSON.stringify([...loadRechecks(subjectKey), isCorrect ? 1 : 0].slice(-RECHECKS)));
  }
  const ok = isCorrect ? (before?.ok || 0) + 1 : 0;
  const err = !isCorrect ? now : ok < 2 && now - error < NIGHT_H * HOUR ? error : 0;
  return { ...memory, err, ok, next: pauseEnd({ last: now, ok }, soon) };
}

// Исходы проверок ошибок после паузы: 1 — вспомнил сам, 0 — снова ошибся
function loadRechecks(subjectKey) {
  try {
    const list = JSON.parse(storageGet('rechecks:' + subjectKey));
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

// Сколько мест из n отдать ошибкам и повторению. Новым — столько, чтобы при одной попытке в день успеть весь банк
// к экзамену; не успеваем — ошибкам, у которых прошла пауза (ripe), всё равно остаётся доля
function reviewSlots(n, unseen, days, ripe, rechecks) {
  const failRate = (rechecks.filter(ok => !ok).length + 1) / (rechecks.length + 2);
  const share = ERROR_SHARE_MIN + (ERROR_SHARE_MAX - ERROR_SHARE_MIN) * failRate;
  return Math.max(Math.round(n * ERROR_SHARE_MIN), Math.min(Math.round(n * share), ripe), n - Math.ceil(unseen / days));
}

// a[0], b[0], a[1], b[1]…, затем остаток более длинного
const alternate = (a, b) => [...a.flatMap((x, i) => i < b.length ? [x, b[i]] : [x]), ...b.slice(a.length)];

// Каждый вопрос — один раз. Ошибок сверх ERROR_SHARE_MAX не берём, пока есть новые и повторы;
// не хватило и их — добираем теми, что дольше всего не показывались, даже если они на паузе
function buildNormalQuiz(pool, subjectKey, n, now = Date.now()) {
  n = Math.min(n, pool.length);
  const progress = loadProgress(subjectKey);
  const exam = examDayEnd(subjectKey, now), soon = soonExam(subjectKey, now);
  const target = Math.min(exam || Infinity, now + PLAN_HORIZON_H * HOUR);
  const errors = [], due = [], fresh = [], rest = [];
  shuffleArray(pool).forEach(q => { // при равном приоритете — случайный порядок
    const mem = progress[questionKey(q)], prior = questionPrior(subjectKey, q), openAt = availableAt(mem, soon);
    const x = { q, mem, openAt, gain: reviewGain(mem, now, target, prior) };
    if (!mem) {
      x.gain -= Math.max(0, (prior.p - GUESS_P) / (1 - GUESS_P)); // часть людей знает и так, иначе первыми шли бы самые лёгкие
      fresh.push(x);
    } else if (openAt > now) rest.push(x);
    else if (openError(mem)) errors.push(x);
    else if ((soon && mem.ok === 1) || recallProb(mem, soon || now) < DUE_R) due.push(x); // накануне единственный верный ответ проверяем
    else rest.push(x);
  });
  // первой идёт ошибка, что ждёт дольше; но давний долг не заслоняет ошибки последнего часа: берём их через одну
  errors.sort((a, b) => a.openAt - b.openAt);
  const recent = x => now - x.openAt < HOUR;
  const queue = alternate(errors.filter(recent), errors.filter(x => !recent(x)));
  due.sort((a, b) => b.gain - a.gain);
  fresh.sort((a, b) => b.gain - a.gain);
  rest.sort((a, b) => a.mem.last - b.mem.last);

  const days = Math.max(1, exam ? (exam - now) / DAY - 1 : PLAN_HORIZON_H / 24); // без самого дня экзамена
  const reviews = [...queue.splice(0, Math.round(n * ERROR_SHARE_MAX)), ...due];
  const plan = reviews.splice(0, reviewSlots(n, fresh.length, days, errors.length, loadRechecks(subjectKey)));
  plan.push(...[...fresh, ...reviews, ...queue, ...rest].slice(0, n - plan.length));
  // ошибки — через одну с начала попытки, чтобы вернуться вскоре после паузы; остальное вперемешку
  const isError = x => errors.includes(x);
  return alternate(plan.filter(isError), shuffleArray(plan.filter(x => !isError(x)))).map(x => x.q);
}

// Копия ошибки встаёт в случайное место: не ближе REASK_GAP вопросов, не вплотную к другому переспросу и не так,
// чтобы переспросы шли в порядке ошибок. Места нет (конец попытки) — не переспрашиваем: есть паузы и «Повторить ошибки»
function scheduleReask(question) {
  const queue = state.questions, original = question.original || question;
  const from = state.currentIndex + 1 + REASK_GAP, spots = [];
  for (let j = from; j <= queue.length; j++) {
    if (!queue[j - 1].reask && !queue[j]?.reask) spots.push(j);
  }
  if (!spots.length) return;
  const at = shuffleArray(spots)[0];
  queue.splice(at, 0, { ...question, reask: true, original });
  // переспросы выстроились в порядке ошибок — меняем новый с предыдущим, если зазор позволяет
  const pending = queue.map((q, j) => j).filter(j => j > state.currentIndex && queue[j].reask);
  const order = pending.map(j => state.wrongQuestions.indexOf(queue[j].original));
  const prev = pending[pending.indexOf(at) - 1];
  if (prev >= from && order.every((n, k) => !k || n > order[k - 1])) [queue[prev], queue[at]] = [queue[at], queue[prev]];
  elements.totalQuestions.textContent = queue.length;
  elements.nextBtn.textContent = 'Следующий вопрос';
}

// Итог ответа: «правильно/неправильно», счёт, память и (в умном режиме) повтор в попытке
function finishAnswer(question, isCorrect, message) {
  showFeedback(isCorrect, message);
  elements.nextBtn.disabled = false;
  if (!isSmart()) { // без оценки скорости и повторов внутри попытки
    if (isCorrect) {
      state.score++;
      elements.currentScore.textContent = state.score;
    } else if (!state.wrongQuestions.includes(question)) {
      state.wrongQuestions.push(question);
    }
    if (state.quizMode === 'normal' && !state.isRetry) {
      recordAnswer(question, isCorrect ? 'good' : 'again', isCorrect, !isCorrect, Date.now() - state.questionShownAt);
    }
    return;
  }
  const answersOnly = state.revealedAt > state.questionShownAt;
  const ms = Date.now() - (answersOnly ? state.revealedAt : state.questionShownAt);
  const speed = answerSpeed(question, ms, personalPace(), answersOnly);
  const unsure = isCorrect && speed === 'doubt';
  const confidentError = !isCorrect && speed === 'normal';
  const grade = !isCorrect || unsure ? 'again' : speed === 'normal' ? 'good' : 'hard';
  recordAnswer(question, grade, isCorrect, confidentError, ms);
  if (isCorrect && !question.reask) {
    state.score++;
    elements.currentScore.textContent = state.score;
    if (speed !== 'distracted') rememberPace(ms / (3000 + questionChars(question, answersOnly) * 60));
  }
  if (!isCorrect) scheduleReask(question); // переспрашиваем только ошибки
}

function uniqueQuestions(pool) {
  const seen = new Set();
  return pool.filter(q => { const k = questionKey(q); return !seen.has(k) && seen.add(k); });
}

// Сводка для стартового экрана: прогноз балла к экзамену (или через 3 дня), сколько помните к нему, ошибки, новые
function memorySummary(subjectKey, now = Date.now()) {
  const progress = loadProgress(subjectKey);
  const exam = examDayEnd(subjectKey, now);
  const target = exam || now + PLAN_HORIZON_H * HOUR;
  const s = { exam, total: 0, remembered: 0, mistakes: 0, fresh: 0, score: 0 };
  uniqueQuestions(getSubjectQuestionsPool(subjectKey)).forEach(q => {
    const mem = progress[questionKey(q)];
    const r = recallProb(mem, target);
    s.total++;
    s.score += r + (1 - r) * GUESS_P; // на экзамене забытое можно угадать
    if (r >= REMEMBER_R) s.remembered++;
    if (!mem) s.fresh++;
    else if (mem.wrong) s.mistakes++;
  });
  s.score = s.total ? Math.round(100 * s.score / s.total) : 0;
  return s;
}

// 40 вопросов с наибольшим приростом шанса вспомнить к экзамену (но не дальше 3 дней вперёд).
// Вопросы на паузе — только если остальных не хватило, начиная с самых давних
function buildSmartQuiz(pool, subjectKey, n, now = Date.now()) {
  const progress = loadProgress(subjectKey);
  const target = Math.min(examDayEnd(subjectKey, now) || Infinity, now + PLAN_HORIZON_H * HOUR);
  const soon = soonExam(subjectKey, now);
  const ready = [], paused = [];
  shuffleArray(uniqueQuestions(pool)).forEach(q => { // при равном приросте — случайный порядок
    const mem = progress[questionKey(q)];
    if (availableAt(mem, soon) > now) return paused.push({ q, mem });
    const prior = questionPrior(subjectKey, q);
    let gain = reviewGain(mem, now, target, prior);
    if (!mem) gain -= Math.max(0, (prior.p - GUESS_P) / (1 - GUESS_P)); // как в «40 вопросов»: не только самые лёгкие
    ready.push({ q, gain });
  });
  ready.sort((a, b) => b.gain - a.gain);
  paused.sort((a, b) => a.mem.last - b.mem.last);
  return shuffleArray([...ready, ...paused].slice(0, n).map(x => x.q));
}

// Генерация уникального ID пользователя
function generateUserId() {
  return 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
}

// ============================================
// DOM-элементы
// ============================================

const elements = {
  appHeader: document.getElementById('app-header'),
  appMain: document.getElementById('app-main'),
  appFooter: document.getElementById('app-footer'),
  startScreen: document.getElementById('start-screen'),
  quizScreen: document.getElementById('quiz-screen'),
  resultsScreen: document.getElementById('results-screen'),
  startTitle: document.getElementById('start-title'),
  startBtn: document.getElementById('start-btn'),
  emptyBankNotice: document.getElementById('empty-bank-notice'),
  currentQuestion: document.getElementById('current-question'),
  totalQuestions: document.getElementById('total-questions'),
  currentScore: document.getElementById('current-score'),
  progressFill: document.getElementById('progress-fill'),
  timer: document.getElementById('timer'),
  timerDisplay: document.getElementById('timer-display'),
  smartOptions: document.getElementById('smart-options'),
  infoTime: document.getElementById('info-time'),
  infoTimeLabel: document.getElementById('info-time-label'),
  questionText: document.getElementById('question-text'),
  questionCode: document.querySelector('#question-code code'),
  revealBtn: document.getElementById('reveal-btn'),
  recallFirst: document.getElementById('recall-first'),
  examDate: document.getElementById('exam-date'),
  answersContainer: document.getElementById('answers-container'),
  multiHint: document.getElementById('multi-hint'),
  confirmBtn: document.getElementById('confirm-btn'),
  feedback: document.getElementById('feedback'),
  nextBtn: document.getElementById('next-btn'),
  exitBtn: document.getElementById('exit-btn'),
  resultsTitle: document.getElementById('results-title'),
  resultsSubjectName: document.getElementById('results-subject-name'),
  resultsIcon: document.getElementById('results-icon'),
  finalScore: document.getElementById('final-score'),
  scoreLabel: document.getElementById('score-label'),
  resultsMessage: document.getElementById('results-message'),
  correctCount: document.getElementById('correct-count'),
  wrongCount: document.getElementById('wrong-count'),
  timeTaken: document.getElementById('time-taken'),
  restartBtn: document.getElementById('restart-btn'),
  retryWrongBtn: document.getElementById('retry-wrong-btn'),
  smartHint: document.getElementById('smart-hint'),
  chooseSubjectBtn: document.getElementById('choose-subject-btn'),
  themeToggle: document.getElementById('theme-toggle'),
  // Элементы для имени
  nameModal: document.getElementById('name-modal'),
  nameForm: document.getElementById('name-form'),
  modalTitle: document.getElementById('modal-title'),
  modalDescription: document.getElementById('modal-description'),
  nameInput: document.getElementById('name-input'),
  nameError: document.getElementById('name-error'),
  saveNameBtn: document.getElementById('save-name-btn'),
  cancelNameBtn: document.getElementById('cancel-name-btn'),
  changeNameBtn: document.getElementById('change-name-btn'),
  userNameDisplay: document.getElementById('user-name-display'),
  // Элементы для переключения предметов (десктоп + мобильная шторка)
  subjectSwitcher: document.getElementById('subject-switcher'),
  subjectDesktopSearch: document.getElementById('subject-desktop-search'),
  subjectDesktopClear: document.getElementById('subject-desktop-clear'),
  subjectTrigger: document.getElementById('subject-trigger'),
  subjectTriggerName: document.getElementById('subject-trigger-name'),
  subjectTriggerCount: document.getElementById('subject-trigger-count'),
  currentSubjectName: document.getElementById('current-subject-name'),
  currentSubjectCount: document.getElementById('current-subject-count'),
  subjectSheet: document.getElementById('subject-sheet'),
  subjectSheetTitle: document.getElementById('subject-sheet-title'),
  subjectSheetClose: document.getElementById('subject-sheet-close'),
  subjectSheetSearch: document.getElementById('subject-sheet-search'),
  subjectSheetClear: document.getElementById('subject-sheet-clear'),
  subjectSheetList: document.getElementById('subject-sheet-list'),
  // Показатели на старте
  infoQuestions: document.getElementById('info-questions'),
  infoQuestionsLabel: document.getElementById('info-questions-label'),
  infoPoints: document.getElementById('info-points'),
  infoPointsLabel: document.getElementById('info-points-label'),
  // Элементы для режима теста
  quizModeSelector: document.getElementById('quiz-mode-selector'),
  modeButtons: document.querySelectorAll('.mode-btn')
};

// ============================================
// Управление именем пользователя
// ============================================

function loadUserData() {
  const savedName = storageGet('userName');
  const savedId = storageGet('userId');

  // Если нет ID — генерируем новый
  if (!savedId) {
    state.userId = generateUserId();
    storageSet('userId', state.userId);
  } else {
    state.userId = savedId;
  }

  if (savedName) {
    state.userName = savedName;
    // Проверяем секретный режим при загрузке
    state.isSecretMode = isSecretName(savedName);
    updateNameDisplay();
    return true;
  }
  updateNameDisplay();
  return false;
}

function updateNameDisplay() {
  const displayName = state.userName || 'Гость';
  elements.userNameDisplay.textContent = displayName;
  if (elements.changeNameBtn) {
    elements.changeNameBtn.setAttribute('aria-label', `Сменить имя: ${displayName}`);
  }
}

function setBackgroundInert(isInert) {
  [elements.appHeader, elements.appMain, elements.appFooter].forEach(el => {
    if (el) el.inert = isInert;
  });
}

function clearNameError() {
  if (elements.nameError) elements.nameError.classList.add('hidden');
  if (elements.nameInput) elements.nameInput.setAttribute('aria-invalid', 'false');
}

function showNameModal(isChanging = false) {
  state.isChangingName = isChanging;
  clearNameError();

  if (isChanging) {
    elements.modalTitle.textContent = 'Сменить имя';
    elements.modalDescription.textContent = 'Введите новое имя';
    elements.nameInput.value = state.userName || '';
    if (elements.cancelNameBtn) elements.cancelNameBtn.classList.remove('hidden');
  } else {
    elements.modalTitle.textContent = 'Как вас зовут?';
    elements.modalDescription.textContent = 'Введите ваше имя для отслеживания результатов';
    elements.nameInput.value = '';
    if (elements.cancelNameBtn) elements.cancelNameBtn.classList.add('hidden');
  }

  setBackgroundInert(true);
  elements.nameModal.classList.remove('hidden');
  elements.nameInput.focus();
}

function hideNameModal(returnFocus = false) {
  elements.nameModal.classList.add('hidden');
  setBackgroundInert(false);
  clearNameError();
  if (returnFocus && elements.changeNameBtn) {
    elements.changeNameBtn.focus();
  }
}

function saveName() {
  const newName = elements.nameInput.value.trim();

  if (!newName) {
    if (elements.nameError) elements.nameError.classList.remove('hidden');
    elements.nameInput.setAttribute('aria-invalid', 'true');
    elements.nameInput.focus();
    return;
  }

  const oldName = state.userName;
  const isNewUser = !oldName && !state.isChangingName;
  const wasChanging = state.isChangingName;

  state.userName = newName;
  storageSet('userName', newName);

  state.isSecretMode = isSecretName(newName);

  // Показываем/скрываем режим выбора для секретного пользователя
  updateSecretModeUI();
  renderAllSubjectLists();
  updateStartInfo();

  updateNameDisplay();
  hideNameModal(wasChanging);
  
  if (typeof FirebasePresence !== 'undefined') {
    FirebasePresence.updateStatus({ name: newName });
  }

  // Если новый пользователь — отправляем приветствие
  if (isNewUser) {
    sendNewUserToDiscord(newName);
  }
  // Если меняем имя — отправляем в Discord
  else if (state.isChangingName && oldName && oldName !== newName) {
    sendNameChangeToDiscord(oldName, newName);
  }
}

// Показать переключатель режима (доступен всем)
function updateSecretModeUI() {
  if (elements.quizModeSelector) {
    elements.quizModeSelector.classList.remove('hidden');
  }
}

// ============================================
// Discord Webhook
// ============================================

async function sendToDiscord(payload) {
  // Используем CORS-прокси для обхода блокировки Discord
  // Варианты прокси (если один не работает, попробуйте другой):
  const CORS_PROXIES = [
    'https://corsproxy.io/?',
    'https://api.allorigins.win/raw?url=',
    'https://cors-anywhere.herokuapp.com/'
  ];

  const proxyUrl = CORS_PROXIES[0] + encodeURIComponent(DISCORD_WEBHOOK_URL);

  try {
    await fetch(proxyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    console.log('Результаты отправлены в Discord');
  } catch (error) {
    console.error('Ошибка отправки в Discord:', error);
    // Пробуем альтернативный прокси
    try {
      const altProxyUrl = CORS_PROXIES[1] + encodeURIComponent(DISCORD_WEBHOOK_URL);
      await fetch(altProxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      console.log('Результаты отправлены через альтернативный прокси');
    } catch (e) {
      console.error('Все прокси недоступны:', e);
    }
  }
}

function sendResultsToDiscord(score, correct, wrong, percent, totalQuestions) {
  // Определяем цвет embed по результату
  let color;
  if (percent >= 90) color = 0x22c55e; // зелёный
  else if (percent >= 70) color = 0x3b82f6; // синий
  else if (percent >= 50) color = 0xf59e0b; // жёлтый
  else color = 0xef4444; // красный

  // Вычисляем время прохождения
  const elapsedMs = Date.now() - state.startTime;
  const elapsedMinutes = Math.floor(elapsedMs / 60000);
  const elapsedSeconds = Math.floor((elapsedMs % 60000) / 1000);
  const timeString = `${elapsedMinutes} мин ${elapsedSeconds} сек`;

  // Название предмета
  const subjectName = subjects[state.selectedSubject].name;

  // Режим теста
  const modeText = state.isRetry ? 'Повтор ошибок'
    : { all: 'Все вопросы', smart: 'Умное повторение' }[state.quizMode] || '40 вопросов';

  const payload = {
    embeds: [{
      title: '📝 Результат теста',
      color: color,
      fields: [
        { name: '👤 Пользователь', value: state.userName || 'Аноним', inline: true },
        { name: '🆔 ID', value: `\`${state.userId}\``, inline: true },
        { name: '📚 Предмет', value: subjectName, inline: true },
        { name: '📋 Режим', value: modeText, inline: true },
        { name: '✅ Правильных', value: `${correct}/${totalQuestions}`, inline: true },
        { name: '❌ Неправильных', value: `${wrong}`, inline: true },
        { name: '📊 Процент', value: `${percent}%`, inline: true },
        { name: '⏱️ Время', value: timeString, inline: true },
        { name: '📅 Дата', value: new Date().toLocaleString('ru-RU'), inline: true }
      ],
      footer: { text: 'Тест для самооценивания v1.7' }
    }]
  };

  sendToDiscord(payload);
}

function sendNameChangeToDiscord(oldName, newName) {
  const payload = {
    embeds: [{
      title: '✏️ Смена имени',
      color: 0x8b5cf6, // фиолетовый
      fields: [
        { name: '🆔 ID', value: `\`${state.userId}\``, inline: false },
        { name: '📛 Старое имя', value: oldName, inline: true },
        { name: '➡️ Новое имя', value: newName, inline: true },
        { name: '📅 Дата', value: new Date().toLocaleString('ru-RU'), inline: false }
      ],
      footer: { text: 'Тест для самооценивания v1.7' }
    }]
  };

  sendToDiscord(payload);
}

function sendNewUserToDiscord(userName) {
  const payload = {
    embeds: [{
      title: '🎉 Новый пользователь!',
      color: 0x10b981, // зелёный изумрудный
      description: `Добро пожаловать в тест!`,
      fields: [
        { name: '👤 Имя', value: userName, inline: true },
        { name: '🆔 ID', value: `\`${state.userId}\``, inline: true },
        { name: '📅 Дата регистрации', value: new Date().toLocaleString('ru-RU'), inline: false }
      ],
      footer: { text: 'Тест для самооценивания v1.7' }
    }]
  };

  sendToDiscord(payload);
}

// ============================================
// Переключение темы
// ============================================

function applyTheme(isDark) {
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (colorSchemeMeta) colorSchemeMeta.content = 'dark';
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (colorSchemeMeta) colorSchemeMeta.content = 'light';
  }
  if (elements.themeToggle) {
    elements.themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Включить светлую тему' : 'Включить тёмную тему'
    );
  }
}

function initTheme() {
  const savedTheme = storageGet('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
  applyTheme(isDark);
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const nextDark = !isDark;
  applyTheme(nextDark);
  storageSet('theme', nextDark ? 'dark' : 'light');
}

// ============================================
// Утилиты
// ============================================

// Умная система (память, повторы, тайминги) работает только в режиме «Умное повторение»
function isSmart() {
  return state.quizMode === 'smart' && !state.isRetry;
}

function startTimer() {
  state.timeRemaining = TIMER_MINUTES * 60;
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.timeRemaining--;
    updateTimerDisplay();
    if (state.timeRemaining <= 0) {
      stopTimer();
      showResults();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const minutes = Math.floor(state.timeRemaining / 60);
  const seconds = state.timeRemaining % 60;
  elements.timer.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  elements.timerDisplay.classList.toggle('danger', state.timeRemaining <= 60);
  elements.timerDisplay.classList.toggle('warning', state.timeRemaining > 60 && state.timeRemaining <= 300);
}

function stopTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
}

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function showScreen(screenName, options = {}) {
  const { moveFocus = true } = options;
  elements.startScreen.classList.remove('active');
  elements.quizScreen.classList.remove('active');
  elements.resultsScreen.classList.remove('active');

  switch (screenName) {
    case 'start':
      elements.startScreen.classList.add('active');
      updateStartInfo(); // счётчики повторения меняются после каждой попытки
      break;
    case 'quiz':
      elements.quizScreen.classList.add('active');
      break;
    case 'results':
      elements.resultsScreen.classList.add('active');
      break;
  }

  if (moveFocus) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (screenName === 'start' && elements.startTitle) {
      elements.startTitle.focus({ preventScroll: true });
    } else if (screenName === 'results' && elements.resultsTitle) {
      elements.resultsTitle.focus({ preventScroll: true });
    }
  }

  // Firebase: обновляем статус экрана
  if (typeof FirebasePresence !== 'undefined') {
    FirebasePresence.updateStatus({
      screen: screenName,
      subject: state.selectedSubject,
      question: state.currentIndex + 1,
      total: state.questions.length,
      score: state.score
    });
  }
}

function isMultiAnswerQuestion(question) {
  const correctCount = question.answers.filter(a => a.isCorrect).length;
  return correctCount > 1;
}

// ============================================
// Логика теста
// ============================================

// presetQuestions — готовый список (например, «Повторить ошибки»); из обработчика клика приходит event
function initQuiz(presetQuestions) {
  const isRetry = Array.isArray(presetQuestions);
  // Берём вопросы из выбранного предмета
  const currentSubject = subjects[state.selectedSubject];
  if (!currentSubject) return;

  // В секретном режиме для innovation используем v2 вопросы
  let questionsPool = getSubjectQuestionsPool(state.selectedSubject);
  if (questionsPool.length === 0) return;
  if (state.isSecretMode && state.selectedSubject === 'innovation' && currentSubject.questionsV2?.length > 0) {
    console.log('🔓 Secret mode: using v2 questions');
  }

  if (isRetry) {
    state.questions = shuffleArray(presetQuestions);
    // случайно мог выпасть порядок самих ошибок — тогда разворачиваем
    if (state.questions.every((q, i) => q === presetQuestions[i])) state.questions.reverse();
  } else if (state.quizMode === 'all') {
    state.questions = shuffleArray([...questionsPool]); // Все вопросы в случайном порядке
  } else if (state.quizMode === 'smart') {
    state.questions = buildSmartQuiz(questionsPool, state.selectedSubject, QUESTIONS_PER_TEST);
  } else {
    state.questions = buildNormalQuiz(questionsPool, state.selectedSubject, QUESTIONS_PER_TEST);
  }

  state.isRetry = isRetry;
  state.wrongQuestions = [];
  state.currentIndex = 0;
  state.score = 0;
  state.answered = false;
  state.selectedAnswers = [];
  state.isMultiAnswer = false;
  state.startTime = Date.now();
  state.isQuizActive = true;

  // Блокируем переключатель предметов
  if (elements.subjectSwitcher) {
    elements.subjectSwitcher.classList.add('disabled');
  }

  // Скрываем переключатель режимов во время теста
  if (elements.quizModeSelector) {
    elements.quizModeSelector.classList.add('hidden');
  }

  elements.totalQuestions.textContent = state.questions.length;
  elements.currentScore.textContent = '0';

  showScreen('quiz');

  // Таймер только в «40 вопросов»; в остальных режимах — без него
  stopTimer();
  elements.timerDisplay.classList.remove('warning', 'danger');
  if (state.quizMode === 'normal' && !isRetry) {
    startTimer();
  } else {
    elements.timer.textContent = '∞';
  }

  renderQuestion();
}

const CHECK_ICON_SVG = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const CROSS_ICON_SVG = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';

function setAnswerStatus(btn, statusType) {
  const indicator = btn.querySelector('.answer-indicator');
  const srStatus = btn.querySelector('.answer-sr-status');
  if (statusType === 'correct') {
    if (indicator) indicator.innerHTML = CHECK_ICON_SVG;
    if (srStatus) srStatus.textContent = ' — Правильный ответ';
  } else if (statusType === 'wrong') {
    if (indicator) indicator.innerHTML = CROSS_ICON_SVG;
    if (srStatus) srStatus.textContent = ' — Неправильный ответ';
  } else if (statusType === 'selected') {
    if (indicator) indicator.innerHTML = CHECK_ICON_SVG;
    if (srStatus) srStatus.textContent = '';
  } else {
    if (indicator) indicator.innerHTML = '';
    if (srStatus) srStatus.textContent = '';
  }
}

function renderQuestion() {
  const question = state.questions[state.currentIndex];
  if (!question) return;

  state.isMultiAnswer = isMultiAnswerQuestion(question);
  state.selectedAnswers = [];
  state.answered = false;
  state.questionShownAt = Date.now();
  // «Сначала вспомни»: варианты скрыты, пока не попробуешь вспомнить ответ сам
  const recallFirst = isSmart() && elements.recallFirst.checked;
  elements.answersContainer.classList.toggle('hidden', recallFirst);
  elements.revealBtn.classList.toggle('hidden', !recallFirst);

  const progress = ((state.currentIndex) / state.questions.length) * 100;
  elements.currentQuestion.textContent = state.currentIndex + 1;
  elements.progressFill.style.width = `${progress}%`;
  // В вопросах с кодом первая строка — сам вопрос, остальное — код
  const [title, ...code] = question.question.split('\n');
  elements.questionText.textContent = title;
  elements.questionCode.replaceChildren(...code.map(line => {
    const span = document.createElement('span');
    span.textContent = line;
    // перенесённая часть встаёт на 4 знака правее отступа самой строки
    span.style.setProperty('--hang', `${line.match(/^ */)[0].length + 4}ch`);
    return span;
  }));
  elements.questionCode.parentElement.hidden = code.length === 0;

  // Firebase: обновляем прогресс
  if (typeof FirebasePresence !== 'undefined') {
    FirebasePresence.updateStatus({
      question: state.currentIndex + 1,
      total: state.questions.length,
      score: state.score
    });
  }

  if (state.isMultiAnswer) {
    elements.multiHint.classList.remove('hidden');
    elements.confirmBtn.classList.toggle('hidden', recallFirst);
    elements.confirmBtn.disabled = true;
  } else {
    elements.multiHint.classList.add('hidden');
    elements.confirmBtn.classList.add('hidden');
  }

  elements.answersContainer.innerHTML = '';
  const shuffledAnswers = shuffleArray(question.answers);

  shuffledAnswers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = state.isMultiAnswer ? 'answer-btn is-multi' : 'answer-btn';
    btn.dataset.correct = answer.isCorrect ? 'true' : 'false';
    btn.dataset.index = index;
    if (state.isMultiAnswer) {
      btn.setAttribute('aria-pressed', 'false');
    }

    const letter = String.fromCharCode(65 + index);

    const letterEl = document.createElement('span');
    letterEl.className = 'answer-letter';
    letterEl.setAttribute('aria-hidden', 'true');
    letterEl.textContent = letter;

    const textEl = document.createElement('span');
    textEl.className = 'answer-text';
    textEl.textContent = answer.text;

    const srStatusEl = document.createElement('span');
    srStatusEl.className = 'answer-sr-status visually-hidden';

    const indicatorEl = document.createElement('span');
    indicatorEl.className = 'answer-indicator';
    indicatorEl.setAttribute('aria-hidden', 'true');

    btn.append(letterEl, textEl, srStatusEl, indicatorEl);

    btn.addEventListener('click', () => handleAnswerClick(btn, answer, index));
    elements.answersContainer.appendChild(btn);
  });

  elements.feedback.classList.add('hidden');
  elements.feedback.className = 'feedback hidden';
  elements.feedback.innerHTML = '';
  elements.nextBtn.disabled = true;

  if (state.currentIndex === state.questions.length - 1) {
    elements.nextBtn.textContent = 'Завершить тест';
  } else {
    elements.nextBtn.textContent = 'Следующий вопрос';
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
  elements.questionText.focus({ preventScroll: true });
}

function handleAnswerClick(btn, answer, index) {
  if (state.answered) return;

  if (state.isMultiAnswer) {
    handleMultiAnswerClick(btn, answer, index);
  } else {
    handleSingleAnswerClick(btn, answer);
  }
}

function handleSingleAnswerClick(btn, answer) {
  state.answered = true;

  const allButtons = elements.answersContainer.querySelectorAll('.answer-btn');
  allButtons.forEach(b => b.disabled = true);

  allButtons.forEach(b => {
    if (b.dataset.correct === 'true') {
      b.classList.add('correct');
      setAnswerStatus(b, 'correct');
    }
  });

  if (!answer.isCorrect) {
    btn.classList.add('wrong');
    setAnswerStatus(btn, 'wrong');
  }
  finishAnswer(state.questions[state.currentIndex], answer.isCorrect, answer.isCorrect ? 'Правильно!' : 'Неправильно.');
}

function handleMultiAnswerClick(btn, answer, index) {
  const selectedIndex = state.selectedAnswers.findIndex(a => a.index === index);

  if (selectedIndex > -1) {
    state.selectedAnswers.splice(selectedIndex, 1);
    btn.classList.remove('selected');
    btn.setAttribute('aria-pressed', 'false');
    setAnswerStatus(btn, 'none');
  } else {
    state.selectedAnswers.push({ index, answer, btn });
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
    setAnswerStatus(btn, 'selected');
  }

  elements.confirmBtn.disabled = state.selectedAnswers.length === 0;
}

function confirmMultiAnswer() {
  if (state.answered || state.selectedAnswers.length === 0) return;

  state.answered = true;

  const allButtons = elements.answersContainer.querySelectorAll('.answer-btn');
  allButtons.forEach(b => b.disabled = true);
  elements.confirmBtn.disabled = true;

  const correctAnswers = [];
  allButtons.forEach(b => {
    if (b.dataset.correct === 'true') {
      b.classList.remove('selected');
      b.classList.add('correct');
      setAnswerStatus(b, 'correct');
      correctAnswers.push(b);
    }
  });

  const selectedCorrect = state.selectedAnswers.filter(a => a.answer.isCorrect);
  const selectedWrong = state.selectedAnswers.filter(a => !a.answer.isCorrect);

  selectedWrong.forEach(a => {
    a.btn.classList.remove('selected');
    a.btn.classList.add('wrong');
    setAnswerStatus(a.btn, 'wrong');
  });

  const isFullyCorrect =
    selectedCorrect.length === correctAnswers.length &&
    selectedWrong.length === 0;

  finishAnswer(state.questions[state.currentIndex], isFullyCorrect, isFullyCorrect ? 'Правильно!' : 'Неправильно.');
}

function showFeedback(isCorrect, message) {
  elements.feedback.classList.remove('hidden', 'correct', 'wrong');
  elements.feedback.classList.add(isCorrect ? 'correct' : 'wrong');

  const icon = isCorrect
    ? `<svg class="feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
         <path d="M20 6L9 17l-5-5"/>
       </svg>`
    : `<svg class="feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
         <circle cx="12" cy="12" r="10"/>
         <path d="M15 9l-6 6M9 9l6 6"/>
       </svg>`;

  elements.feedback.innerHTML = icon;
  elements.feedback.append(document.createTextNode(message));
}

function goToNext() {
  state.currentIndex++;
  // второе касание двойного тапа иначе попадёт в вариант ответа нового вопроса или в кнопку итогов
  elements.appMain.style.pointerEvents = 'none';
  setTimeout(() => { elements.appMain.style.pointerEvents = ''; }, 300);

  if (state.currentIndex >= state.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  stopTimer();
  state.isQuizActive = false;
  if (elements.subjectSwitcher) {
    elements.subjectSwitcher.classList.remove('disabled');
  }
  showScreen('results');

  const wrongLeft = state.wrongQuestions.length;
  elements.retryWrongBtn.classList.toggle('hidden', wrongLeft === 0);
  elements.retryWrongBtn.textContent = `Повторить ошибки (${wrongLeft})`;
  elements.restartBtn.classList.toggle('btn-primary', wrongLeft === 0);
  elements.restartBtn.classList.toggle('btn-secondary', wrongLeft > 0);

  const total = state.questions.filter(q => !q.reask).length; // повторы внутри попытки в счёт не идут
  const correct = state.score;
  const wrong = total - correct;
  const percent = Math.round((correct / total) * 100);
  const score100 = Math.round((correct / total) * 100);

  // Вычисляем время прохождения
  const elapsedMs = Date.now() - state.startTime;
  const elapsedMinutes = Math.floor(elapsedMs / 60000);
  const elapsedSeconds = Math.floor((elapsedMs % 60000) / 1000);
  const timeString = `${elapsedMinutes}:${elapsedSeconds.toString().padStart(2, '0')}`;

  elements.finalScore.textContent = score100;
  // Умный режим и повтор ошибок — точность тренировки, 'all' — %, обычный — из 100 баллов
  if (elements.scoreLabel) {
    const training = state.isRetry || state.quizMode === 'smart'; // часть банка — не балл за экзамен
    const bankSummary = training && memorySummary(state.selectedSubject);
    elements.scoreLabel.textContent = training
      ? `% верных в тренировке · охвачено ${bankSummary.total - bankSummary.fresh} из ${bankSummary.total}`
      : state.quizMode === 'all' ? '%' : 'из 100 баллов';
  }
  if (elements.resultsSubjectName && subjects[state.selectedSubject]) {
    elements.resultsSubjectName.textContent = subjects[state.selectedSubject].name;
  }
  elements.correctCount.textContent = correct;
  elements.wrongCount.textContent = wrong;
  elements.timeTaken.textContent = timeString;

  let iconClass, emoji, message;

  if (percent >= 90) {
    iconClass = 'excellent';
    emoji = '🏆';
    message = 'Красавчик бро не сомнивался в тебе';
  } else if (percent >= 70) {
    iconClass = 'good';
    emoji = '👍';
    message = 'Хорошо бро';
  } else if (percent >= 50) {
    iconClass = 'average';
    emoji = '📚';
    message = 'Ну бро чет мало';
  } else {
    iconClass = 'poor';
    emoji = '💪';
    message = 'Ебать лашок';
  }

  elements.resultsIcon.className = `results-icon ${iconClass}`;
  elements.resultsIcon.textContent = emoji;
  elements.resultsMessage.textContent = message;

  // Отправляем результаты в Discord
  sendResultsToDiscord(score100, correct, wrong, percent, total);
}

// ============================================
// Обработчики событий
// ============================================

elements.startBtn.addEventListener('click', initQuiz);
elements.nextBtn.addEventListener('click', goToNext);

elements.revealBtn.addEventListener('click', () => {
  elements.answersContainer.classList.remove('hidden');
  elements.revealBtn.classList.add('hidden');
  state.revealedAt = Date.now();
  if (state.isMultiAnswer) elements.confirmBtn.classList.remove('hidden');
  elements.answersContainer.querySelector('.answer-btn')?.focus();
});

elements.examDate.addEventListener('change', () => {
  storageSet('examDate:' + state.selectedSubject, elements.examDate.value);
  updateStartInfo();
});

elements.recallFirst.checked = storageGet('recallFirst') === '1';
elements.recallFirst.addEventListener('change', () => storageSet('recallFirst', elements.recallFirst.checked ? '1' : '0'));
elements.restartBtn.addEventListener('click', initQuiz);
elements.retryWrongBtn.addEventListener('click', () => initQuiz([...state.wrongQuestions]));
elements.themeToggle.addEventListener('click', toggleTheme);
elements.confirmBtn.addEventListener('click', confirmMultiAnswer);

// Кнопка выхода из теста
elements.exitBtn.addEventListener('click', exitQuiz);

// События для работы с именем
elements.changeNameBtn.addEventListener('click', () => showNameModal(true));
if (elements.nameForm) {
  elements.nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    saveName();
  });
} else {
  elements.saveNameBtn.addEventListener('click', saveName);
}
if (elements.cancelNameBtn) {
  elements.cancelNameBtn.addEventListener('click', () => hideNameModal(true));
}
elements.nameInput.addEventListener('input', () => {
  clearNameError();
});

// Кнопка «Выбрать предмет» на экране результатов
if (elements.chooseSubjectBtn) {
  elements.chooseSubjectBtn.addEventListener('click', () => {
    updateSecretModeUI();
    showScreen('start', { moveFocus: false });
    if (window.matchMedia('(min-width: 900px)').matches) {
      if (elements.subjectDesktopSearch) {
        elements.subjectDesktopSearch.focus();
      }
    } else {
      openSubjectSheet();
    }
  });
}

// ============================================
// Выбор предмета (каталог + поиск + мобильная шторка)
// ============================================

function normalizeSearchQuery(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е');
}

function formatNumberRu(num) {
  return String(num).replace('.', ',');
}

function loadSelectedSubject() {
  const keys = Object.keys(subjects);
  const fallback = keys[0] || 'hardware';
  const saved = storageGet(SUBJECT_STORAGE_KEY);
  if (saved && Object.prototype.hasOwnProperty.call(subjects, saved)) {
    state.selectedSubject = saved;
  } else {
    state.selectedSubject = fallback;
  }
}

function updateStartInfo() {
  loadQuestionStats(state.selectedSubject);
  if (elements.examDate) elements.examDate.value = examDateValue(state.selectedSubject);
  const poolLength = getSubjectQuestionsPool(state.selectedSubject).length;
  const countText = `${poolLength} ${pluralizeRu(poolLength, 'вопрос', 'вопроса', 'вопросов')}`;

  if (elements.subjectTriggerCount) elements.subjectTriggerCount.textContent = countText;
  if (elements.currentSubjectCount) elements.currentSubjectCount.textContent = countText;

  const isEmpty = poolLength === 0;
  if (elements.emptyBankNotice) {
    elements.emptyBankNotice.classList.toggle('hidden', !isEmpty);
  }
  if (elements.startBtn) {
    elements.startBtn.disabled = isEmpty;
  }

  const smartMode = state.quizMode === 'smart';
  if (elements.smartOptions) elements.smartOptions.classList.toggle('hidden', !smartMode);
  if (elements.smartHint) {
    elements.smartHint.classList.toggle('hidden', !smartMode);
    if (smartMode) {
      const m = memorySummary(state.selectedSubject);
      const when = m.exam
        ? `на экзамене ${new Date(m.exam).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}`
        : 'через 3 дня (дата экзамена не указана)';
      elements.smartHint.textContent =
        `Прогноз ${when}: ≈${m.score} из 100 · помните к нему: ${m.remembered} из ${m.total} · ` +
        `ошибок: ${m.mistakes} · новых: ${m.fresh}`;
    }
  }

  if (!elements.infoQuestions || !elements.infoPoints) return;

  if (state.quizMode === 'all') {
    elements.infoQuestions.textContent = poolLength;
    if (elements.infoQuestionsLabel) {
      elements.infoQuestionsLabel.textContent = pluralizeRu(poolLength, 'вопрос', 'вопроса', 'вопросов');
    }
    elements.infoPoints.textContent = '%';
    if (elements.infoPointsLabel) elements.infoPointsLabel.textContent = 'результат';
    elements.infoTime.textContent = '∞';
    if (elements.infoTimeLabel) elements.infoTimeLabel.textContent = 'без таймера';
  } else {
    const count = poolLength > 0 ? Math.min(QUESTIONS_PER_TEST, poolLength) : 0;
    const pts = count > 0 ? +(100 / count).toFixed(2) : 0;
    elements.infoQuestions.textContent = count;
    if (elements.infoQuestionsLabel) {
      elements.infoQuestionsLabel.textContent = pluralizeRu(count, 'вопрос', 'вопроса', 'вопросов');
    }
    elements.infoPoints.textContent = formatNumberRu(pts);
    if (elements.infoPointsLabel) elements.infoPointsLabel.textContent = 'балла за ответ';
    elements.infoTime.textContent = smartMode ? '∞' : TIMER_MINUTES;
    if (elements.infoTimeLabel) elements.infoTimeLabel.textContent = smartMode ? 'без таймера' : 'минут';
  }
}

function renderSubjectList(container, query = '', idPrefix = 'subject') {
  if (!container) return;

  const normalizedQuery = normalizeSearchQuery(query);
  const entries = Object.entries(subjects).filter(([, subject]) => {
    if (!normalizedQuery) return true;
    return normalizeSearchQuery(subject.name).includes(normalizedQuery);
  });

  container.innerHTML = '';

  if (entries.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'subject-empty';
    empty.textContent = 'Предметы не найдены';
    container.appendChild(empty);
    return;
  }

  entries.forEach(([key, subject]) => {
    const isActive = key === state.selectedSubject;
    const count = getSubjectQuestionsPool(key).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = `${idPrefix}-${key}`;
    btn.className = isActive ? 'subject-btn subject-row active' : 'subject-btn subject-row';
    btn.dataset.subject = key;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', isActive ? 'true' : 'false');

    const infoEl = document.createElement('span');
    infoEl.className = 'subject-row-info';

    const nameEl = document.createElement('span');
    nameEl.className = 'subject-row-name';
    nameEl.textContent = subject.name;

    const countEl = document.createElement('span');
    countEl.className = 'subject-row-count';
    countEl.textContent = `${count} ${pluralizeRu(count, 'вопрос', 'вопроса', 'вопросов')}`;

    infoEl.appendChild(nameEl);
    infoEl.appendChild(countEl);

    const checkEl = document.createElement('span');
    checkEl.className = 'subject-row-check';
    checkEl.setAttribute('aria-hidden', 'true');
    checkEl.innerHTML = CHECK_ICON_SVG;

    btn.appendChild(infoEl);
    btn.appendChild(checkEl);
    container.appendChild(btn);
  });
}

function renderAllSubjectLists() {
  const desktopQuery = elements.subjectDesktopSearch ? elements.subjectDesktopSearch.value : '';
  const sheetQuery = elements.subjectSheetSearch ? elements.subjectSheetSearch.value : '';
  renderSubjectList(elements.subjectSwitcher, desktopQuery, 'subject');
  renderSubjectList(elements.subjectSheetList, sheetQuery, 'sheet-subject');
}

function syncSearchClearButton(inputEl, clearBtn) {
  if (!inputEl || !clearBtn) return;
  clearBtn.classList.toggle('hidden', inputEl.value.length === 0);
}

function selectSubject(subjectKey, options = {}) {
  const { persist = true } = options;
  if (state.isQuizActive) return;
  if (!Object.prototype.hasOwnProperty.call(subjects, subjectKey)) return;

  state.selectedSubject = subjectKey;
  if (persist) {
    storageSet(SUBJECT_STORAGE_KEY, subjectKey);
  }

  [elements.subjectSwitcher, elements.subjectSheetList].forEach(container => {
    if (!container) return;
    const buttons = container.querySelectorAll('.subject-btn[data-subject]');
    buttons.forEach(b => {
      const active = b.dataset.subject === subjectKey;
      b.classList.toggle('active', active);
      b.setAttribute('aria-checked', active ? 'true' : 'false');
    });
  });

  const subjectName = subjects[subjectKey].name;
  if (elements.currentSubjectName) {
    elements.currentSubjectName.textContent = subjectName;
  }
  if (elements.subjectTriggerName) {
    elements.subjectTriggerName.textContent = subjectName;
  }

  updateStartInfo();
}

function openSubjectSheet() {
  if (!elements.subjectSheet || state.isQuizActive) return;
  if (elements.subjectSheetSearch) {
    elements.subjectSheetSearch.value = '';
    syncSearchClearButton(elements.subjectSheetSearch, elements.subjectSheetClear);
  }
  renderSubjectList(elements.subjectSheetList, '', 'sheet-subject');

  if (typeof elements.subjectSheet.showModal === 'function') {
    if (!elements.subjectSheet.open) {
      elements.subjectSheet.showModal();
    }
  } else {
    elements.subjectSheet.setAttribute('open', '');
  }

  // Фокус на кнопку закрытия, чтобы клавиатура не перекрывала список
  if (elements.subjectSheetClose) {
    elements.subjectSheetClose.focus();
  }
}

function closeSubjectSheet(options = {}) {
  const { returnFocus = true } = options;
  if (!elements.subjectSheet) return;

  if (elements.subjectSheetSearch) {
    elements.subjectSheetSearch.value = '';
    syncSearchClearButton(elements.subjectSheetSearch, elements.subjectSheetClear);
  }

  if (elements.subjectSheet.open && typeof elements.subjectSheet.close === 'function') {
    elements.subjectSheet.close();
  } else {
    elements.subjectSheet.removeAttribute('open');
  }

  if (returnFocus && elements.subjectTrigger) {
    elements.subjectTrigger.focus();
  }
}

// События каталога предметов (десктоп)
if (elements.subjectSwitcher) {
  elements.subjectSwitcher.addEventListener('click', (e) => {
    const btn = e.target.closest('.subject-btn[data-subject]');
    if (!btn) return;
    selectSubject(btn.dataset.subject);
  });
}

if (elements.subjectDesktopSearch) {
  elements.subjectDesktopSearch.addEventListener('input', () => {
    syncSearchClearButton(elements.subjectDesktopSearch, elements.subjectDesktopClear);
    renderSubjectList(elements.subjectSwitcher, elements.subjectDesktopSearch.value, 'subject');
  });
}

if (elements.subjectDesktopClear) {
  elements.subjectDesktopClear.addEventListener('click', () => {
    elements.subjectDesktopSearch.value = '';
    syncSearchClearButton(elements.subjectDesktopSearch, elements.subjectDesktopClear);
    renderSubjectList(elements.subjectSwitcher, '', 'subject');
    elements.subjectDesktopSearch.focus();
  });
}

// События мобильной шторки выбора предмета
if (elements.subjectTrigger) {
  elements.subjectTrigger.addEventListener('click', openSubjectSheet);
}

if (elements.subjectSheetClose) {
  elements.subjectSheetClose.addEventListener('click', () => closeSubjectSheet({ returnFocus: true }));
}

if (elements.subjectSheet) {
  elements.subjectSheet.addEventListener('click', (e) => {
    if (e.target === elements.subjectSheet) {
      closeSubjectSheet({ returnFocus: true });
    }
  });
  elements.subjectSheet.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeSubjectSheet({ returnFocus: true });
  });
}

if (elements.subjectSheetList) {
  elements.subjectSheetList.addEventListener('click', (e) => {
    const btn = e.target.closest('.subject-btn[data-subject]');
    if (!btn) return;
    selectSubject(btn.dataset.subject);
    closeSubjectSheet({ returnFocus: true });
  });
}

if (elements.subjectSheetSearch) {
  elements.subjectSheetSearch.addEventListener('input', () => {
    syncSearchClearButton(elements.subjectSheetSearch, elements.subjectSheetClear);
    renderSubjectList(elements.subjectSheetList, elements.subjectSheetSearch.value, 'sheet-subject');
  });
}

if (elements.subjectSheetClear) {
  elements.subjectSheetClear.addEventListener('click', () => {
    elements.subjectSheetSearch.value = '';
    syncSearchClearButton(elements.subjectSheetSearch, elements.subjectSheetClear);
    renderSubjectList(elements.subjectSheetList, '', 'sheet-subject');
    elements.subjectSheetSearch.focus();
  });
}

// Закрытие мобильной шторки при переходе на десктоп >= 900px
const desktopMediaQuery = window.matchMedia('(min-width: 900px)');
const handleDesktopBreakpoint = (e) => {
  if (e.matches && elements.subjectSheet && elements.subjectSheet.open) {
    closeSubjectSheet({ returnFocus: false });
    if (elements.subjectDesktopSearch) {
      elements.subjectDesktopSearch.focus();
    }
  }
};
if (desktopMediaQuery.addEventListener) {
  desktopMediaQuery.addEventListener('change', handleDesktopBreakpoint);
}

// Закрытие модального окна смены имени по Escape и клику по фону
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.isChangingName && !elements.nameModal.classList.contains('hidden')) {
    hideNameModal(true);
  }
});

elements.nameModal.addEventListener('click', (e) => {
  if (e.target === elements.nameModal && state.isChangingName) {
    hideNameModal(true);
  }
});

// События для переключения режимов теста
elements.modeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (state.isQuizActive) return;

    const mode = btn.dataset.mode;
    state.quizMode = mode;

    // Обновляем активную кнопку
    elements.modeButtons.forEach(b => {
      const isCurrent = b === btn;
      b.classList.toggle('active', isCurrent);
      b.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
    });

    updateStartInfo();
  });
});

// Функция выхода из теста
function exitQuiz() {
  if (confirm('Вы уверены, что хотите выйти? Прогресс будет потерян.')) {
    stopTimer();
    state.isQuizActive = false;
    if (elements.subjectSwitcher) {
      elements.subjectSwitcher.classList.remove('disabled');
    }
    // Возвращаем переключатель режимов для секретного пользователя
    updateSecretModeUI();
    showScreen('start');
  }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadSelectedSubject();

  // Проверяем данные пользователя (имя и ID)
  if (!loadUserData()) {
    showNameModal(false);
  }

  // Показываем режим выбора для секретного пользователя
  updateSecretModeUI();

  // Рендерим список предметов из subjects и применяем сохранённый выбор
  renderAllSubjectLists();
  selectSubject(state.selectedSubject, { persist: false });

  // Проверяем загрузку вопросов
  const currentSubject = subjects[state.selectedSubject];
  if (!currentSubject || currentSubject.questions.length === 0) {
    console.warn('Вопросы текущего предмета не загружены');
  }

  // Firebase Presence — отслеживание пользователя
  if (typeof FirebasePresence !== 'undefined') {
    FirebasePresence.goOnline(state.userId, state.userName, 'start');
    AlertSystem.init(state.userId);

    // Обновляем присутствие при уходе со страницы
    window.addEventListener('beforeunload', () => {
      FirebasePresence.goOffline();
    });
  }
});

