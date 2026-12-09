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
    questions: typeof javascriptQuestions !== 'undefined' ? javascriptQuestions : []
  },
  tiad: {
    name: 'Технологии интеллектуального анализа данных',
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
  startTime: null,
  userName: null,
  userId: null,
  isChangingName: false,
  selectedSubject: 'hardware',
  isQuizActive: false,
  isSecretMode: false,
  quizMode: 'smart' // 'smart' = умное повторение по 40 вопросов, 'all' = все вопросы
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
    return subject.questionsV2;
  }
  return Array.isArray(subject.questions) ? subject.questions : [];
}

// ============================================
// Интервальное повторение
// Сроки считаются по времени, а не по числу попыток: забывание зависит от времени,
// поэтому схема одинаково работает и при 2–3 заходах в день, и при частых долгих.
// Ошибка или верно, но «Не уверен» → повтор через 5 вопросов в этой же попытке;
//   верно на повторе → через 1 ч (уверенная ошибка — через 30 мин);
// верно, но долго думал → через 3 ч;
// уверенно верно → 5 ч → 1 день → 2 дня → 4 дня.
// Если вопрос попался раньше срока (добор попытки до 40 или «Повторить ошибки»),
// верный ответ срок не двигает: свежая память ещё не значит, что запомнилось.
// ============================================

const REVIEW_INTERVALS_MIN = [300, 1440, 2880, 5760];
const HARD_INTERVAL_MIN = 180;
const RELEARN_MIN = 60; // исправленная в попытке ошибка
const RELEARN_CONFIDENT_MIN = 30; // уверенные ошибки чаще возвращаются спустя время — повторяем раньше
const CONFIDENT_WRONG_PAUSE_MS = 4000;
const LEARNED_BOX = 2; // выучен после 2 уверенных верных ответов подряд
const REASK_GAP = 5; // ошибку переспрашиваем в этой же попытке через 5 вопросов
const WRONG_PAUSE_MS = 2500; // после ошибки «Далее» включается не сразу — время прочитать верный ответ

// Ожидаемое время ответа: ~17 знаков/с на чтение вопроса и вариантов + 3 с на выбор.
// Верный ответ дольше двух таких сроков считаем неуверенным.
function isSlowAnswer(question, ms) {
  const chars = question.question.length + question.answers.reduce((n, a) => n + a.text.length, 0);
  return ms > 2 * (3000 + chars * 60);
}

// В банках встречаются дубли текста (иногда с другим правильным ответом), поэтому ключ — текст + верные ответы
function questionKey(q) {
  return q.question + '\n' + q.answers.filter(a => a.isCorrect).map(a => a.text).join('|');
}

function progressStorageKey(subjectKey) {
  return 'progress:' + subjectKey;
}

// { [ключ вопроса]: { box, due: timestamp } }, box 0 = последний ответ с ошибкой
function loadProgress(subjectKey) {
  try {
    return JSON.parse(storageGet(progressStorageKey(subjectKey))) || {};
  } catch (e) {
    return {};
  }
}

// grade: 'good' — уверенно верно, 'hard' — верно, но долго, 'again' — ошибка или верно наугад («Не уверен»)
function recordAnswer(question, grade) {
  const original = question.original || question;
  if (grade === 'again' && !state.wrongQuestions.includes(original)) state.wrongQuestions.push(original);
  const progress = loadProgress(state.selectedSubject);
  const key = questionKey(question);
  const entry = progress[key] || { box: 0, due: 0 };
  if (grade === 'again') {
    entry.box = 0;
    entry.due = Date.now();
  } else if (question.reask) {
    entry.due = Date.now() + (question.confidentError ? RELEARN_CONFIDENT_MIN : RELEARN_MIN) * 60000;
  } else if (entry.due > Date.now()) {
    return; // раньше срока — расписание не трогаем
  } else if (grade === 'hard') {
    entry.box = Math.max(entry.box, 1);
    entry.due = Date.now() + HARD_INTERVAL_MIN * 60000;
  } else {
    entry.box = Math.min(entry.box + 1, REVIEW_INTERVALS_MIN.length);
    entry.due = Date.now() + REVIEW_INTERVALS_MIN[entry.box - 1] * 60000;
  }
  progress[key] = entry;
  storageSet(progressStorageKey(state.selectedSubject), JSON.stringify(progress));
}

// Вставить копию вопроса через REASK_GAP вопросов, чтобы ответить верно ещё в этой попытке
function scheduleReask(question, confidentError) {
  const copy = { ...question, reask: true, original: question.original || question, confidentError };
  state.questions.splice(Math.min(state.currentIndex + 1 + REASK_GAP, state.questions.length), 0, copy);
  elements.totalQuestions.textContent = state.questions.length;
  elements.nextBtn.textContent = 'Следующий вопрос';
}

// Итог ответа: расписание, повтор в попытке, счёт и пояснение
// «Не уверен» отмечают до ответа; без отметки неуверенность угадываем по времени ответа
function finishAnswer(question, isCorrect, message) {
  const unsure = state.unsure;
  elements.unsureBtn.disabled = true;
  const slow = isCorrect && !unsure && isSlowAnswer(question, Date.now() - state.questionShownAt);
  recordAnswer(question, !isCorrect || unsure ? 'again' : slow ? 'hard' : 'good');
  if (isCorrect && !question.reask) {
    state.score++;
    elements.currentScore.textContent = state.score;
  }
  if (isCorrect && !unsure) {
    showFeedback(true, message + (slow ? ' Долго думали — вопрос вернётся раньше.' : ''));
    elements.nextBtn.disabled = false;
    return;
  }
  // ошибка или угаданный ответ: переспросим в этой попытке и дадим время прочитать верный ответ
  const confidentError = !isCorrect && !unsure;
  scheduleReask(question, confidentError);
  showFeedback(isCorrect, message + (isCorrect ? ' Вы не были уверены' : confidentError ? ' Уверенная ошибка — запомните верный ответ.' : '') +
    (isCorrect ? ' — вопрос вернётся через несколько вопросов.' : ' Вопрос вернётся через несколько вопросов.'));
  setTimeout(() => { if (state.questions[state.currentIndex] === question) elements.nextBtn.disabled = false; },
    confidentError ? CONFIDENT_WRONG_PAUSE_MS : WRONG_PAUSE_MS);
}

// Раскладка пула без дублей: ошибки, пора повторить (срок вышел), новые, отложенные (срок не вышел)
function classifyPool(pool, progress, now = Date.now()) {
  const groups = { mistakes: [], due: [], fresh: [], later: [], learned: 0 };
  const seen = new Set();
  pool.forEach(q => {
    const key = questionKey(q);
    if (seen.has(key)) return;
    seen.add(key);
    const entry = progress[key];
    if (entry?.box >= LEARNED_BOX) groups.learned++;
    if (!entry) groups.fresh.push(q);
    else if (entry.due <= now) (entry.box === 0 ? groups.mistakes : groups.due).push(q);
    else groups.later.push(q);
  });
  groups.later.sort((a, b) => progress[questionKey(a)].due - progress[questionKey(b)].due);
  return groups;
}

// Сначала ошибки и вопросы, которым пора на повтор, затем новые, затем ближайшие по сроку
function buildSmartQuiz(pool, progress, n) {
  const g = classifyPool(pool, progress);
  const picked = [...shuffleArray(g.mistakes), ...shuffleArray(g.due), ...shuffleArray(g.fresh), ...g.later];
  return shuffleArray(picked.slice(0, n));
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
  questionText: document.getElementById('question-text'),
  questionCode: document.querySelector('#question-code code'),
  unsureBtn: document.getElementById('unsure-btn'),
  revealBtn: document.getElementById('reveal-btn'),
  recallFirst: document.getElementById('recall-first'),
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
    : { all: 'Все вопросы', smart: 'Умное повторение' }[state.quizMode];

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

  // Режим 'all' — все вопросы (перемешанные), иначе 40 вопросов умного повторения
  if (isRetry) {
    state.questions = shuffleArray(presetQuestions);
  } else if (state.quizMode === 'all') {
    state.questions = shuffleArray([...questionsPool]); // Все вопросы в случайном порядке
  } else {
    state.questions = buildSmartQuiz(questionsPool, loadProgress(state.selectedSubject), QUESTIONS_PER_TEST);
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
  state.unsure = false;
  elements.unsureBtn.disabled = false;
  elements.unsureBtn.setAttribute('aria-pressed', 'false');
  // «Сначала вспомни»: варианты скрыты, пока не попробуешь вспомнить ответ сам
  const recallFirst = elements.recallFirst.checked;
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

    btn.innerHTML = `
      <span class="answer-letter" aria-hidden="true">${letter}</span>
      <span class="answer-text">${answer.text}</span>
      <span class="answer-sr-status visually-hidden"></span>
      <span class="answer-indicator" aria-hidden="true"></span>
    `;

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

  const message = isFullyCorrect ? 'Правильно! Все ответы верны.'
    : selectedCorrect.length > 0 && selectedWrong.length === 0
      ? `Частично верно. Вы выбрали ${selectedCorrect.length} из ${correctAnswers.length} правильных.`
      : 'Неправильно.';
  finishAnswer(state.questions[state.currentIndex], isFullyCorrect, message);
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

  elements.feedback.innerHTML = icon + message;
}

function goToNext() {
  state.currentIndex++;

  if (state.currentIndex >= state.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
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
  // В режиме 'all' показываем %, в обычном — из 100 баллов
  if (elements.scoreLabel) {
    elements.scoreLabel.textContent = state.quizMode === 'all' ? '%' : 'из 100 баллов';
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

elements.unsureBtn.addEventListener('click', () => {
  if (state.answered) return;
  state.unsure = !state.unsure;
  elements.unsureBtn.setAttribute('aria-pressed', String(state.unsure));
});

elements.revealBtn.addEventListener('click', () => {
  elements.answersContainer.classList.remove('hidden');
  elements.revealBtn.classList.add('hidden');
  if (state.isMultiAnswer) elements.confirmBtn.classList.remove('hidden');
  elements.answersContainer.querySelector('.answer-btn')?.focus();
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

  if (elements.smartHint) {
    const isSmart = state.quizMode === 'smart';
    elements.smartHint.classList.toggle('hidden', !isSmart);
    if (isSmart) {
      const g = classifyPool(getSubjectQuestionsPool(state.selectedSubject), loadProgress(state.selectedSubject));
      const next = g.later[0] && loadProgress(state.selectedSubject)[questionKey(g.later[0])].due;
      const sameDay = next && new Date(next).toDateString() === new Date().toDateString();
      const nextText = next ? ` · следующий повтор ${new Date(next).toLocaleString('ru-RU',
        sameDay ? { hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}` : '';
      elements.smartHint.textContent =
        `Выучено: ${g.learned} из ${g.mistakes.length + g.due.length + g.fresh.length + g.later.length} · ` +
        `ошибок: ${g.mistakes.length} · пора повторить: ${g.due.length} · новых: ${g.fresh.length}${nextText}`;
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
  } else {
    const count = poolLength > 0 ? Math.min(QUESTIONS_PER_TEST, poolLength) : 0;
    const pts = count > 0 ? +(100 / count).toFixed(2) : 0;
    elements.infoQuestions.textContent = count;
    if (elements.infoQuestionsLabel) {
      elements.infoQuestionsLabel.textContent = pluralizeRu(count, 'вопрос', 'вопроса', 'вопросов');
    }
    elements.infoPoints.textContent = formatNumberRu(pts);
    if (elements.infoPointsLabel) elements.infoPointsLabel.textContent = 'балла за ответ';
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

