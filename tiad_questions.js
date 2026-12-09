// Parsed 350 questions for ТИАД
const tiadQuestions = [
  {
    "id": 1,
    "question": "Как называют более широкий процесс получения знаний из данных, важной частью которого считается Data Mining?",
    "answers": [
      {
        "text": "KDD",
        "isCorrect": true
      },
      {
        "text": "ETL",
        "isCorrect": false
      },
      {
        "text": "OLAP",
        "isCorrect": false
      },
      {
        "text": "SQL",
        "isCorrect": false
      },
      {
        "text": "CRM",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 2,
    "question": "Что называется объектом наблюдения в анализе данных?",
    "answers": [
      {
        "text": "То, о чём собрана одна запись",
        "isCorrect": true
      },
      {
        "text": "Характеристика отдельной записи",
        "isCorrect": false
      },
      {
        "text": "Результат, который нужно предсказать",
        "isCorrect": false
      },
      {
        "text": "Способ обучения или поиска",
        "isCorrect": false
      },
      {
        "text": "Правило, полученное при анализе",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 3,
    "question": "Что такое признак в анализе данных?",
    "answers": [
      {
        "text": "Характеристика объекта",
        "isCorrect": true
      },
      {
        "text": "Единица наблюдения",
        "isCorrect": false
      },
      {
        "text": "Итоговый прогноз модели",
        "isCorrect": false
      },
      {
        "text": "Способ поиска групп",
        "isCorrect": false
      },
      {
        "text": "Номер записи в таблице",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 4,
    "question": "Как называется результат, который нужно предсказать?",
    "answers": [
      {
        "text": "Целевая переменная",
        "isCorrect": true
      },
      {
        "text": "Объект наблюдения",
        "isCorrect": false
      },
      {
        "text": "Категориальный признак",
        "isCorrect": false
      },
      {
        "text": "Обучающая выборка",
        "isCorrect": false
      },
      {
        "text": "Идентификатор записи",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 5,
    "question": "Чем модель отличается от алгоритма в интеллектуальном анализе данных?",
    "answers": [
      {
        "text": "Модель является результатом обучения",
        "isCorrect": true
      },
      {
        "text": "Модель задаёт способ обучения или поиска",
        "isCorrect": false
      },
      {
        "text": "Модель является набором исходных записей",
        "isCorrect": false
      },
      {
        "text": "Модель определяет единицу наблюдения",
        "isCorrect": false
      },
      {
        "text": "Модель совпадает с целевой переменной",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 6,
    "question": "Как называется настройка модели на примерах?",
    "answers": [
      {
        "text": "Обучение",
        "isCorrect": true
      },
      {
        "text": "Применение",
        "isCorrect": false
      },
      {
        "text": "Кластеризация",
        "isCorrect": false
      },
      {
        "text": "Подготовка",
        "isCorrect": false
      },
      {
        "text": "Интерпретация",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 7,
    "question": "Какая задача относит объект к одной из заранее определённых категорий?",
    "answers": [
      {
        "text": "Классификация",
        "isCorrect": true
      },
      {
        "text": "Кластеризация",
        "isCorrect": false
      },
      {
        "text": "Регрессия",
        "isCorrect": false
      },
      {
        "text": "Ассоциативный анализ",
        "isCorrect": false
      },
      {
        "text": "Обнаружение аномалий",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 8,
    "question": "Какую задачу обычно рассматривают, если нужен не класс, а число?",
    "answers": [
      {
        "text": "Регрессию",
        "isCorrect": true
      },
      {
        "text": "Классификацию",
        "isCorrect": false
      },
      {
        "text": "Кластеризацию",
        "isCorrect": false
      },
      {
        "text": "Поиск ассоциаций",
        "isCorrect": false
      },
      {
        "text": "Рекомендацию",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 9,
    "question": "В какой задаче нет готовых правильных групп и объекты объединяются по сходству признаков?",
    "answers": [
      {
        "text": "Кластеризация",
        "isCorrect": true
      },
      {
        "text": "Классификация",
        "isCorrect": false
      },
      {
        "text": "Регрессия",
        "isCorrect": false
      },
      {
        "text": "Обнаружение аномалий",
        "isCorrect": false
      },
      {
        "text": "Рекомендация",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 10,
    "question": "Что ищет ассоциативный анализ?",
    "answers": [
      {
        "text": "Повторяющиеся сочетания событий",
        "isCorrect": true
      },
      {
        "text": "Числовое значение результата",
        "isCorrect": false
      },
      {
        "text": "Наблюдения, отличные от ожидаемых",
        "isCorrect": false
      },
      {
        "text": "Заранее заданные категории",
        "isCorrect": false
      },
      {
        "text": "Причины покупки товара",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 11,
    "question": "Как называется доля чеков с печеньем среди чеков с чаем в правиле «чай → печенье»?",
    "answers": [
      {
        "text": "Достоверность",
        "isCorrect": true
      },
      {
        "text": "Поддержка",
        "isCorrect": false
      },
      {
        "text": "Коэффициент lift",
        "isCorrect": false
      },
      {
        "text": "Точность",
        "isCorrect": false
      },
      {
        "text": "Общая частота",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 12,
    "question": "Что показывает поддержка сочетания двух товаров, например чая и печенья?",
    "answers": [
      {
        "text": "Долю всех чеков, где есть оба товара",
        "isCorrect": true
      },
      {
        "text": "Долю чеков с печеньем среди чеков с чаем",
        "isCorrect": false
      },
      {
        "text": "Отношение достоверности к частоте печенья",
        "isCorrect": false
      },
      {
        "text": "Долю чеков, где есть хотя бы один товар",
        "isCorrect": false
      },
      {
        "text": "Число чеков, где нет ни одного товара",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 13,
    "question": "Как называется отношение достоверности правила к общей частоте покупки печенья?",
    "answers": [
      {
        "text": "Lift",
        "isCorrect": true
      },
      {
        "text": "Поддержка",
        "isCorrect": false
      },
      {
        "text": "Достоверность",
        "isCorrect": false
      },
      {
        "text": "Полнота",
        "isCorrect": false
      },
      {
        "text": "Точность",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 14,
    "question": "Что называется аномалией в интеллектуальном анализе данных?",
    "answers": [
      {
        "text": "Наблюдение, заметно отличное от ожидаемого",
        "isCorrect": true
      },
      {
        "text": "Наблюдение с пропущенным значением",
        "isCorrect": false
      },
      {
        "text": "Объект без целевой переменной",
        "isCorrect": false
      },
      {
        "text": "Повторяющаяся запись в таблице",
        "isCorrect": false
      },
      {
        "text": "Группа похожих между собой наблюдений",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 15,
    "question": "Что делает рекомендательная система?",
    "answers": [
      {
        "text": "Выбирает и упорядочивает подходящие объекты",
        "isCorrect": true
      },
      {
        "text": "Объединяет объекты по сходству признаков",
        "isCorrect": false
      },
      {
        "text": "Предсказывает числовое значение спроса",
        "isCorrect": false
      },
      {
        "text": "Ищет необычные платёжные операции",
        "isCorrect": false
      },
      {
        "text": "Удаляет дубликаты из таблицы записей",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 16,
    "question": "Как называется ситуация, когда модель хорошо описывает учебные примеры, но плохо работает на новых?",
    "answers": [
      {
        "text": "Переобучение",
        "isCorrect": true
      },
      {
        "text": "Утечка данных",
        "isCorrect": false
      },
      {
        "text": "Кластеризация",
        "isCorrect": false
      },
      {
        "text": "Аномалия",
        "isCorrect": false
      },
      {
        "text": "Систематическая ошибка",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 17,
    "question": "Как называется попадание в обучение информации, недоступной в момент реального прогноза?",
    "answers": [
      {
        "text": "Утечка данных",
        "isCorrect": true
      },
      {
        "text": "Переобучение",
        "isCorrect": false
      },
      {
        "text": "Выброс",
        "isCorrect": false
      },
      {
        "text": "Пропуск значения",
        "isCorrect": false
      },
      {
        "text": "Дубликат записи",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 18,
    "question": "Что представляет собой Google Colab?",
    "answers": [
      {
        "text": "Браузерная среда для блокнотов Python",
        "isCorrect": true
      },
      {
        "text": "Библиотека для ассоциативных правил",
        "isCorrect": false
      },
      {
        "text": "Метод классификации писем",
        "isCorrect": false
      },
      {
        "text": "Система управления базами данных",
        "isCorrect": false
      },
      {
        "text": "Алгоритм кластеризации покупателей",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 19,
    "question": "Какие из перечисленных методов используются для решения задачи классификации?",
    "answers": [
      {
        "text": "Ближайшие соседи и деревья решений",
        "isCorrect": true
      },
      {
        "text": "Поддержка и достоверность правил",
        "isCorrect": false
      },
      {
        "text": "Кластеризация и поиск выбросов",
        "isCorrect": false
      },
      {
        "text": "Lift и поддержка сочетаний",
        "isCorrect": false
      },
      {
        "text": "Сегментация и анализ отзывов",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 20,
    "question": "К какой задаче относится предсказание количества минут опоздания?",
    "answers": [
      {
        "text": "Регрессия",
        "isCorrect": true
      },
      {
        "text": "Классификация",
        "isCorrect": false
      },
      {
        "text": "Кластеризация",
        "isCorrect": false
      },
      {
        "text": "Ассоциативный анализ",
        "isCorrect": false
      },
      {
        "text": "Обнаружение аномалий",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 21,
    "question": "Что выведет следующий код?\nstudents = [\n    {\"id\": \"S01\", \"attendance\": 95, \"tasks\": 9},\n    {\"id\": \"S02\", \"attendance\": 60, \"tasks\": 4},\n    {\"id\": \"S05\", \"attendance\": 90, \"tasks\": 8}\n]\nselected = [s[\"id\"] for s in students if s[\"attendance\"] < 70 and s[\"tasks\"] < 5]\nprint(selected)",
    "answers": [
      {
        "text": "['S02']",
        "isCorrect": true
      },
      {
        "text": "['S02', 'S05']",
        "isCorrect": false
      },
      {
        "text": "['S01', 'S02']",
        "isCorrect": false
      },
      {
        "text": "[]",
        "isCorrect": false
      },
      {
        "text": "['S05']",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 22,
    "question": "Что выведет следующий код?\nstudents = [\n    {\"id\": \"S03\", \"attendance\": 80, \"tasks\": 7},\n    {\"id\": \"S04\", \"attendance\": 55, \"tasks\": 3},\n    {\"id\": \"S05\", \"attendance\": 90, \"tasks\": 8}\n]\nselected = [s[\"id\"] for s in students if s[\"attendance\"] < 85 or s[\"tasks\"] < 5]\nprint(selected)",
    "answers": [
      {
        "text": "['S03', 'S04']",
        "isCorrect": true
      },
      {
        "text": "['S04']",
        "isCorrect": false
      },
      {
        "text": "['S03', 'S04', 'S05']",
        "isCorrect": false
      },
      {
        "text": "['S05']",
        "isCorrect": false
      },
      {
        "text": "[]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 23,
    "question": "Какое число выведет следующий код?\nstudents = [\n    {\"id\": \"S01\", \"attendance\": 95, \"tasks\": 9},\n    {\"id\": \"S02\", \"attendance\": 60, \"tasks\": 4},\n    {\"id\": \"S03\", \"attendance\": 80, \"tasks\": 7},\n    {\"id\": \"S05\", \"attendance\": 90, \"tasks\": 8}\n]\nselected = [s[\"id\"] for s in students if s[\"attendance\"] < 70 or s[\"tasks\"] < 8]\nprint(len(selected))",
    "answers": [
      {
        "text": "2",
        "isCorrect": true
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 24,
    "question": "Что выведет следующий код?\nstudents = [\n    {\"id\": \"S02\", \"attendance\": 60, \"tasks\": 4},\n    {\"id\": \"S03\", \"attendance\": 80, \"tasks\": 7},\n    {\"id\": \"S04\", \"attendance\": 55, \"tasks\": 3}\n]\nselected = [s[\"id\"] for s in students if s[\"attendance\"] <= 60 and s[\"tasks\"] <= 4]\nprint(selected)",
    "answers": [
      {
        "text": "['S02', 'S04']",
        "isCorrect": true
      },
      {
        "text": "['S04']",
        "isCorrect": false
      },
      {
        "text": "['S02']",
        "isCorrect": false
      },
      {
        "text": "[]",
        "isCorrect": false
      },
      {
        "text": "['S02', 'S03', 'S04']",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 25,
    "question": "Как называется процесс обнаружения в больших массивах данных нетривиальных, ранее неизвестных и практически полезных знаний?",
    "answers": [
      {
        "text": "Data Mining",
        "isCorrect": true
      },
      {
        "text": "Data Cleaning",
        "isCorrect": false
      },
      {
        "text": "Data Entry",
        "isCorrect": false
      },
      {
        "text": "Web Design",
        "isCorrect": false
      },
      {
        "text": "Data Backup",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 26,
    "question": "Чем Data Mining отличается от классической статистики?",
    "answers": [
      {
        "text": "Ищет скрытые закономерности без строгой гипотезы",
        "isCorrect": true
      },
      {
        "text": "Проверяет заранее сформулированную гипотезу",
        "isCorrect": false
      },
      {
        "text": "Работает только с небольшими таблицами",
        "isCorrect": false
      },
      {
        "text": "Не использует алгоритмы и вычисления",
        "isCorrect": false
      },
      {
        "text": "Применяется только для отчётов о продажах",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 27,
    "question": "Когда термин «Data Mining» получил широкое распространение?",
    "answers": [
      {
        "text": "В начале 1990-х годов",
        "isCorrect": true
      },
      {
        "text": "В 1960–1970-е годы",
        "isCorrect": false
      },
      {
        "text": "В 1980-е годы",
        "isCorrect": false
      },
      {
        "text": "В 2000-е годы",
        "isCorrect": false
      },
      {
        "text": "В 2010-е годы",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 28,
    "question": "Что обозначает аббревиатура KDD?",
    "answers": [
      {
        "text": "Knowledge Discovery in Databases",
        "isCorrect": true
      },
      {
        "text": "Knowledge Data Design in Systems",
        "isCorrect": false
      },
      {
        "text": "Key Data Discovery Database",
        "isCorrect": false
      },
      {
        "text": "Knowledge Distribution in Databases",
        "isCorrect": false
      },
      {
        "text": "Key Discovery of Data Sets",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 29,
    "question": "Чем является Data Mining по отношению к процессу KDD?",
    "answers": [
      {
        "text": "Центральным этапом процесса",
        "isCorrect": true
      },
      {
        "text": "Синонимом всего процесса",
        "isCorrect": false
      },
      {
        "text": "Этапом сбора данных",
        "isCorrect": false
      },
      {
        "text": "Этапом внедрения знаний",
        "isCorrect": false
      },
      {
        "text": "Независимым от KDD процессом",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 30,
    "question": "Как называется оценка кредитоспособности заёмщиков в финансах?",
    "answers": [
      {
        "text": "Кредитный скоринг",
        "isCorrect": true
      },
      {
        "text": "Fraud detection",
        "isCorrect": false
      },
      {
        "text": "Churn prediction",
        "isCorrect": false
      },
      {
        "text": "Сегментация клиентов",
        "isCorrect": false
      },
      {
        "text": "Анализ корзины",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 31,
    "question": "Какой английский термин обозначает выявление оттока клиентов?",
    "answers": [
      {
        "text": "Churn prediction",
        "isCorrect": true
      },
      {
        "text": "Fraud detection",
        "isCorrect": false
      },
      {
        "text": "Association rules",
        "isCorrect": false
      },
      {
        "text": "Credit scoring",
        "isCorrect": false
      },
      {
        "text": "Web mining",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 32,
    "question": "Какой английский термин обозначает выявление мошеннических операций?",
    "answers": [
      {
        "text": "Fraud detection",
        "isCorrect": true
      },
      {
        "text": "Churn prediction",
        "isCorrect": false
      },
      {
        "text": "Association rules",
        "isCorrect": false
      },
      {
        "text": "Deep learning",
        "isCorrect": false
      },
      {
        "text": "Text mining",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 33,
    "question": "Какой этап процесса включает очистку от ошибок, пропусков и дубликатов?",
    "answers": [
      {
        "text": "Предобработка данных",
        "isCorrect": true
      },
      {
        "text": "Трансформация данных",
        "isCorrect": false
      },
      {
        "text": "Сбор данных",
        "isCorrect": false
      },
      {
        "text": "Интерпретация результатов",
        "isCorrect": false
      },
      {
        "text": "Использование знаний",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 34,
    "question": "К какому этапу процесса анализа относятся нормализация и кодирование категориальных признаков?",
    "answers": [
      {
        "text": "Трансформация данных",
        "isCorrect": true
      },
      {
        "text": "Предобработка данных",
        "isCorrect": false
      },
      {
        "text": "Сбор данных",
        "isCorrect": false
      },
      {
        "text": "Использование знаний",
        "isCorrect": false
      },
      {
        "text": "Интерпретация результатов",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 35,
    "question": "Какие из перечисленных пар являются методологиями процесса анализа данных?",
    "answers": [
      {
        "text": "CRISP-DM и KDD",
        "isCorrect": true
      },
      {
        "text": "SQL и NoSQL",
        "isCorrect": false
      },
      {
        "text": "GPU и TPU",
        "isCorrect": false
      },
      {
        "text": "NumPy и Pandas",
        "isCorrect": false
      },
      {
        "text": "HTML и CSS",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 36,
    "question": "Что такое Google Colaboratory?",
    "answers": [
      {
        "text": "Облачная среда для кода Python в браузере",
        "isCorrect": true
      },
      {
        "text": "Локальная среда для установки библиотек R",
        "isCorrect": false
      },
      {
        "text": "Библиотека Python для построения графиков",
        "isCorrect": false
      },
      {
        "text": "Система управления реляционными базами",
        "isCorrect": false
      },
      {
        "text": "Текстовый редактор для ячеек markdown",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 37,
    "question": "Каким сочетанием клавиш выполняется ячейка кода в Colab?",
    "answers": [
      {
        "text": "Shift+Enter",
        "isCorrect": true
      },
      {
        "text": "Ctrl+S",
        "isCorrect": false
      },
      {
        "text": "Alt+Tab",
        "isCorrect": false
      },
      {
        "text": "Ctrl+Z",
        "isCorrect": false
      },
      {
        "text": "Shift+Tab",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 38,
    "question": "Для чего в Colab используются ячейки markdown?",
    "answers": [
      {
        "text": "Для текстовых пояснений, заголовков и формул",
        "isCorrect": true
      },
      {
        "text": "Для выполнения команд Python",
        "isCorrect": false
      },
      {
        "text": "Для подключения графических процессоров",
        "isCorrect": false
      },
      {
        "text": "Для перезапуска среды выполнения",
        "isCorrect": false
      },
      {
        "text": "Для установки дополнительных библиотек",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 39,
    "question": "Как в Colab называется виртуальная машина, на которой выполняется код?",
    "answers": [
      {
        "text": "Среда выполнения (Runtime)",
        "isCorrect": true
      },
      {
        "text": "Ячейка кода (Code cell)",
        "isCorrect": false
      },
      {
        "text": "Ячейка markdown (Text cell)",
        "isCorrect": false
      },
      {
        "text": "Панель инструментов",
        "isCorrect": false
      },
      {
        "text": "Google Drive",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 40,
    "question": "Какая команда монтирует Google Drive в Colab?",
    "answers": [
      {
        "text": "drive.mount('/content/drive')",
        "isCorrect": true
      },
      {
        "text": "drive.open('/content/drive')",
        "isCorrect": false
      },
      {
        "text": "drive.load('/content/drive')",
        "isCorrect": false
      },
      {
        "text": "drive.connect('/content/drive')",
        "isCorrect": false
      },
      {
        "text": "drive.read('/content/drive')",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 41,
    "question": "Что означает восклицательный знак перед командой !pip install в Colab?",
    "answers": [
      {
        "text": "Команда выполняется как команда shell",
        "isCorrect": true
      },
      {
        "text": "Команда выполняется как код Python",
        "isCorrect": false
      },
      {
        "text": "Команда выполняется с правами GPU",
        "isCorrect": false
      },
      {
        "text": "Команда выполняется в ячейке markdown",
        "isCorrect": false
      },
      {
        "text": "Команда перезапускает среду выполнения",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 42,
    "question": "Какой метод Pandas показывает первые строки таблицы DataFrame?",
    "answers": [
      {
        "text": "df.head()",
        "isCorrect": true
      },
      {
        "text": "df.tail()",
        "isCorrect": false
      },
      {
        "text": "df.info()",
        "isCorrect": false
      },
      {
        "text": "df.shape",
        "isCorrect": false
      },
      {
        "text": "df.describe()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 43,
    "question": "Каким значением Pandas обозначает пропуск в столбце?",
    "answers": [
      {
        "text": "NaN",
        "isCorrect": true
      },
      {
        "text": "Null",
        "isCorrect": false
      },
      {
        "text": "Zero",
        "isCorrect": false
      },
      {
        "text": "Empty",
        "isCorrect": false
      },
      {
        "text": "None0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 44,
    "question": "Что выводит команда df.describe()?",
    "answers": [
      {
        "text": "Базовую статистику по числовым столбцам",
        "isCorrect": true
      },
      {
        "text": "Типы столбцов и число непустых значений",
        "isCorrect": false
      },
      {
        "text": "Первые пять строк набора данных",
        "isCorrect": false
      },
      {
        "text": "Количество строк и столбцов таблицы",
        "isCorrect": false
      },
      {
        "text": "Средний балл по каждой группе",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 45,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    \"name\": [\"Айгерим\", \"Данияр\", \"Мадина\", \"Ерлан\"],\n    \"age\": [20, 21, 19, 20],\n    \"group\": [\"ИС-21\", \"ИС-21\", \"ИС-22\", \"ИС-22\"],\n    \"score\": [85, 78, 92, None]\n})\nprint(df.shape)",
    "answers": [
      {
        "text": "(4, 4)",
        "isCorrect": true
      },
      {
        "text": "(4, 3)",
        "isCorrect": false
      },
      {
        "text": "(3, 4)",
        "isCorrect": false
      },
      {
        "text": "(5, 4)",
        "isCorrect": false
      },
      {
        "text": "16",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 46,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    \"name\": [\"Айгерим\", \"Данияр\", \"Мадина\", \"Ерлан\"],\n    \"score\": [85, 78, 92, None]\n})\nprint(df[\"score\"].count())",
    "answers": [
      {
        "text": "3",
        "isCorrect": true
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 47,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    \"group\": [\"ИС-21\", \"ИС-21\", \"ИС-22\", \"ИС-22\"],\n    \"score\": [85, 78, 92, None]\n})\nprint(df.groupby(\"group\")[\"score\"].mean()[\"ИС-21\"])",
    "answers": [
      {
        "text": "81.5",
        "isCorrect": true
      },
      {
        "text": "163.0",
        "isCorrect": false
      },
      {
        "text": "78.0",
        "isCorrect": false
      },
      {
        "text": "85.0",
        "isCorrect": false
      },
      {
        "text": "85.0 и 78.0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 48,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    \"group\": [\"ИС-21\", \"ИС-21\", \"ИС-22\", \"ИС-22\"],\n    \"score\": [85, 78, 92, None]\n})\nprint(df.groupby(\"group\")[\"score\"].mean()[\"ИС-22\"])",
    "answers": [
      {
        "text": "92.0",
        "isCorrect": true
      },
      {
        "text": "46.0",
        "isCorrect": false
      },
      {
        "text": "nan",
        "isCorrect": false
      },
      {
        "text": "0.0",
        "isCorrect": false
      },
      {
        "text": "184.0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 49,
    "question": "Как называется типизация Python, при которой тип переменной определяется в момент присваивания?",
    "answers": [
      {
        "text": "Динамическая",
        "isCorrect": true
      },
      {
        "text": "Статическая",
        "isCorrect": false
      },
      {
        "text": "Строгая",
        "isCorrect": false
      },
      {
        "text": "Явная",
        "isCorrect": false
      },
      {
        "text": "Ручная",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 50,
    "question": "Какой встроенный тип Python предназначен для целых чисел?",
    "answers": [
      {
        "text": "int",
        "isCorrect": true
      },
      {
        "text": "float",
        "isCorrect": false
      },
      {
        "text": "str",
        "isCorrect": false
      },
      {
        "text": "bool",
        "isCorrect": false
      },
      {
        "text": "NoneType",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 51,
    "question": "Какой тип Python предназначен для вещественных чисел, например 85.5?",
    "answers": [
      {
        "text": "float",
        "isCorrect": true
      },
      {
        "text": "int",
        "isCorrect": false
      },
      {
        "text": "str",
        "isCorrect": false
      },
      {
        "text": "bool",
        "isCorrect": false
      },
      {
        "text": "tuple",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 52,
    "question": "Какой тип Python хранит логические значения True и False?",
    "answers": [
      {
        "text": "bool",
        "isCorrect": true
      },
      {
        "text": "int",
        "isCorrect": false
      },
      {
        "text": "str",
        "isCorrect": false
      },
      {
        "text": "float",
        "isCorrect": false
      },
      {
        "text": "NoneType",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 53,
    "question": "Какое специальное значение Python обозначает отсутствие значения?",
    "answers": [
      {
        "text": "None",
        "isCorrect": true
      },
      {
        "text": "NaN",
        "isCorrect": false
      },
      {
        "text": "False",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "Empty",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 54,
    "question": "Какая функция Python позволяет узнать тип переменной?",
    "answers": [
      {
        "text": "type()",
        "isCorrect": true
      },
      {
        "text": "int()",
        "isCorrect": false
      },
      {
        "text": "str()",
        "isCorrect": false
      },
      {
        "text": "len()",
        "isCorrect": false
      },
      {
        "text": "print()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 55,
    "question": "Какая структура данных Python является упорядоченной изменяемой коллекцией?",
    "answers": [
      {
        "text": "Список (list)",
        "isCorrect": true
      },
      {
        "text": "Кортеж (tuple)",
        "isCorrect": false
      },
      {
        "text": "Множество (set)",
        "isCorrect": false
      },
      {
        "text": "Строка (str)",
        "isCorrect": false
      },
      {
        "text": "Число (int)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 56,
    "question": "Чем кортеж (tuple) отличается от списка (list)?",
    "answers": [
      {
        "text": "Кортеж неизменяем",
        "isCorrect": true
      },
      {
        "text": "Кортеж неупорядочен",
        "isCorrect": false
      },
      {
        "text": "Кортеж хранит пары «ключ – значение»",
        "isCorrect": false
      },
      {
        "text": "Кортеж хранит только уникальные элементы",
        "isCorrect": false
      },
      {
        "text": "Кортеж хранит только числа",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 57,
    "question": "Какая структура хранит пары «ключ – значение»?",
    "answers": [
      {
        "text": "Словарь (dict)",
        "isCorrect": true
      },
      {
        "text": "Список (list)",
        "isCorrect": false
      },
      {
        "text": "Кортеж (tuple)",
        "isCorrect": false
      },
      {
        "text": "Множество (set)",
        "isCorrect": false
      },
      {
        "text": "Строка (str)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 58,
    "question": "Какая структура является неупорядоченной коллекцией уникальных элементов?",
    "answers": [
      {
        "text": "Множество (set)",
        "isCorrect": true
      },
      {
        "text": "Список (list)",
        "isCorrect": false
      },
      {
        "text": "Кортеж (tuple)",
        "isCorrect": false
      },
      {
        "text": "Словарь (dict)",
        "isCorrect": false
      },
      {
        "text": "Строка (str)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 59,
    "question": "Как называется структура данных Python, в которой каждая запись описана словарём с одинаковым набором ключей?",
    "answers": [
      {
        "text": "Список словарей",
        "isCorrect": true
      },
      {
        "text": "Кортеж списков",
        "isCorrect": false
      },
      {
        "text": "Множество кортежей",
        "isCorrect": false
      },
      {
        "text": "Словарь множеств",
        "isCorrect": false
      },
      {
        "text": "Список строк",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 60,
    "question": "Какой цикл повторяет действия, пока выполняется условие?",
    "answers": [
      {
        "text": "while",
        "isCorrect": true
      },
      {
        "text": "for",
        "isCorrect": false
      },
      {
        "text": "if",
        "isCorrect": false
      },
      {
        "text": "def",
        "isCorrect": false
      },
      {
        "text": "lambda",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 61,
    "question": "Как называется компактная запись цикла, создающего новый список?",
    "answers": [
      {
        "text": "Генератор списков (list comprehension)",
        "isCorrect": true
      },
      {
        "text": "Лямбда-функция (lambda function)",
        "isCorrect": false
      },
      {
        "text": "Конструкция if / elif / else",
        "isCorrect": false
      },
      {
        "text": "Цикл while (while loop)",
        "isCorrect": false
      },
      {
        "text": "Множество (set comprehension)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 62,
    "question": "Какое ключевое слово начинает определение функции в Python?",
    "answers": [
      {
        "text": "def",
        "isCorrect": true
      },
      {
        "text": "return",
        "isCorrect": false
      },
      {
        "text": "lambda",
        "isCorrect": false
      },
      {
        "text": "class",
        "isCorrect": false
      },
      {
        "text": "for",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 63,
    "question": "Какое ключевое слово возвращает результат из функции?",
    "answers": [
      {
        "text": "return",
        "isCorrect": true
      },
      {
        "text": "def",
        "isCorrect": false
      },
      {
        "text": "print",
        "isCorrect": false
      },
      {
        "text": "yield",
        "isCorrect": false
      },
      {
        "text": "break",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 64,
    "question": "Как называется компактная запись простой безымянной функции?",
    "answers": [
      {
        "text": "Лямбда-функция",
        "isCorrect": true
      },
      {
        "text": "Генератор списков",
        "isCorrect": false
      },
      {
        "text": "Метод apply()",
        "isCorrect": false
      },
      {
        "text": "Функция type()",
        "isCorrect": false
      },
      {
        "text": "Цикл for",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 65,
    "question": "Какая из функций, судя по названию, считает средний балл учеников одной заданной группы?",
    "answers": [
      {
        "text": "average_by_group",
        "isCorrect": true
      },
      {
        "text": "average_score",
        "isCorrect": false
      },
      {
        "text": "groupby",
        "isCorrect": false
      },
      {
        "text": "passed",
        "isCorrect": false
      },
      {
        "text": "mean_group",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 66,
    "question": "Какая запись Pandas вычисляет средний балл по группам одной строкой?",
    "answers": [
      {
        "text": "df.groupby('group')['score'].mean()",
        "isCorrect": true
      },
      {
        "text": "df['group'].mean('score')",
        "isCorrect": false
      },
      {
        "text": "df.mean('group')['score']",
        "isCorrect": false
      },
      {
        "text": "df.groupby('score')['group'].mean()",
        "isCorrect": false
      },
      {
        "text": "df['score'].group('mean')",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 67,
    "question": "Во что Pandas превращает None при загрузке списка словарей в DataFrame?",
    "answers": [
      {
        "text": "В NaN",
        "isCorrect": true
      },
      {
        "text": "В 0",
        "isCorrect": false
      },
      {
        "text": "В False",
        "isCorrect": false
      },
      {
        "text": "В пустую строку",
        "isCorrect": false
      },
      {
        "text": "В строку 'None'",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 68,
    "question": "С помощью какого метода Pandas применяют собственную функцию к столбцу DataFrame?",
    "answers": [
      {
        "text": "apply()",
        "isCorrect": true
      },
      {
        "text": "groupby()",
        "isCorrect": false
      },
      {
        "text": "mean()",
        "isCorrect": false
      },
      {
        "text": "type()",
        "isCorrect": false
      },
      {
        "text": "head()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 69,
    "question": "Что выведет следующий код?\npassed = lambda score: score is not None and score >= 80\nprint(passed(78), passed(85))",
    "answers": [
      {
        "text": "False True",
        "isCorrect": true
      },
      {
        "text": "True True",
        "isCorrect": false
      },
      {
        "text": "True False",
        "isCorrect": false
      },
      {
        "text": "False False",
        "isCorrect": false
      },
      {
        "text": "None True",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 70,
    "question": "Что выведет следующий код?\nstudents = [\n    {'name': 'Айгерим', 'group': 'ИС-21'},\n    {'name': 'Данияр', 'group': 'ИС-21'},\n    {'name': 'Мадина', 'group': 'ИС-22'}\n]\nis22 = [s['name'] for s in students if s['group'] == 'ИС-22']\nprint(is22)",
    "answers": [
      {
        "text": "['Мадина']",
        "isCorrect": true
      },
      {
        "text": "['Айгерим', 'Данияр']",
        "isCorrect": false
      },
      {
        "text": "['Айгерим', 'Данияр', 'Мадина']",
        "isCorrect": false
      },
      {
        "text": "[]",
        "isCorrect": false
      },
      {
        "text": "Мадина",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 71,
    "question": "Что выведет следующий код?\nscores = [85, 78, 92, None]\nvalid_scores = [s for s in scores if s is not None]\nprint(sum(valid_scores) / len(valid_scores))",
    "answers": [
      {
        "text": "85.0",
        "isCorrect": true
      },
      {
        "text": "63.75",
        "isCorrect": false
      },
      {
        "text": "85",
        "isCorrect": false
      },
      {
        "text": "255.0",
        "isCorrect": false
      },
      {
        "text": "TypeError",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 72,
    "question": "Какое число выведет следующий код?\nstudents = [\n    {'group': 'ИС-21'},\n    {'group': 'ИС-21'},\n    {'group': 'ИС-22'},\n    {'group': 'ИС-22'}\n]\ngroups = {s['group'] for s in students}\nprint(len(groups))",
    "answers": [
      {
        "text": "2",
        "isCorrect": true
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 73,
    "question": "Как называется основной объект библиотеки NumPy?",
    "answers": [
      {
        "text": "ndarray",
        "isCorrect": true
      },
      {
        "text": "DataFrame",
        "isCorrect": false
      },
      {
        "text": "Series",
        "isCorrect": false
      },
      {
        "text": "list",
        "isCorrect": false
      },
      {
        "text": "tuple",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 74,
    "question": "Под каким сокращённым именем обычно подключают NumPy?",
    "answers": [
      {
        "text": "np",
        "isCorrect": true
      },
      {
        "text": "pd",
        "isCorrect": false
      },
      {
        "text": "nm",
        "isCorrect": false
      },
      {
        "text": "plt",
        "isCorrect": false
      },
      {
        "text": "sk",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 75,
    "question": "Как называется приём, при котором арифметическое действие применяется ко всему массиву без явного цикла?",
    "answers": [
      {
        "text": "Векторизация",
        "isCorrect": true
      },
      {
        "text": "Транспонирование",
        "isCorrect": false
      },
      {
        "text": "Индексация",
        "isCorrect": false
      },
      {
        "text": "Нормализация",
        "isCorrect": false
      },
      {
        "text": "Агрегация",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 76,
    "question": "Какая функция создаёт массив NumPy из существующего списка или кортежа?",
    "answers": [
      {
        "text": "np.array()",
        "isCorrect": true
      },
      {
        "text": "np.zeros()",
        "isCorrect": false
      },
      {
        "text": "np.arange()",
        "isCorrect": false
      },
      {
        "text": "np.linspace()",
        "isCorrect": false
      },
      {
        "text": "np.ones()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 77,
    "question": "Какая функция создаёт массив заданной формы, заполненный нулями?",
    "answers": [
      {
        "text": "np.zeros()",
        "isCorrect": true
      },
      {
        "text": "np.ones()",
        "isCorrect": false
      },
      {
        "text": "np.empty_like()",
        "isCorrect": false
      },
      {
        "text": "np.arange()",
        "isCorrect": false
      },
      {
        "text": "np.linspace()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 78,
    "question": "Какая функция NumPy является аналогом range(), но сразу возвращает массив?",
    "answers": [
      {
        "text": "np.arange()",
        "isCorrect": true
      },
      {
        "text": "np.linspace()",
        "isCorrect": false
      },
      {
        "text": "np.array()",
        "isCorrect": false
      },
      {
        "text": "np.random.rand()",
        "isCorrect": false
      },
      {
        "text": "np.zeros()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 79,
    "question": "Какая функция создаёт заданное число точек, равномерно распределённых на отрезке включительно?",
    "answers": [
      {
        "text": "np.linspace()",
        "isCorrect": true
      },
      {
        "text": "np.arange()",
        "isCorrect": false
      },
      {
        "text": "np.zeros()",
        "isCorrect": false
      },
      {
        "text": "np.random.normal()",
        "isCorrect": false
      },
      {
        "text": "np.ones()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 80,
    "question": "Какой атрибут массива возвращает его форму в виде кортежа?",
    "answers": [
      {
        "text": "shape",
        "isCorrect": true
      },
      {
        "text": "ndim",
        "isCorrect": false
      },
      {
        "text": "dtype",
        "isCorrect": false
      },
      {
        "text": "size",
        "isCorrect": false
      },
      {
        "text": "T",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 81,
    "question": "Какой атрибут массива показывает число измерений (осей)?",
    "answers": [
      {
        "text": "ndim",
        "isCorrect": true
      },
      {
        "text": "shape",
        "isCorrect": false
      },
      {
        "text": "size",
        "isCorrect": false
      },
      {
        "text": "dtype",
        "isCorrect": false
      },
      {
        "text": "axis",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 82,
    "question": "Какой атрибут массива хранит тип его элементов?",
    "answers": [
      {
        "text": "dtype",
        "isCorrect": true
      },
      {
        "text": "ndim",
        "isCorrect": false
      },
      {
        "text": "shape",
        "isCorrect": false
      },
      {
        "text": "size",
        "isCorrect": false
      },
      {
        "text": "type",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 83,
    "question": "Какой атрибут массива показывает общее число элементов?",
    "answers": [
      {
        "text": "size",
        "isCorrect": true
      },
      {
        "text": "shape",
        "isCorrect": false
      },
      {
        "text": "ndim",
        "isCorrect": false
      },
      {
        "text": "dtype",
        "isCorrect": false
      },
      {
        "text": "len",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 84,
    "question": "Как называется выбор элементов массива по условию внутри квадратных скобок?",
    "answers": [
      {
        "text": "Булева индексация",
        "isCorrect": true
      },
      {
        "text": "Срез",
        "isCorrect": false
      },
      {
        "text": "Транспонирование",
        "isCorrect": false
      },
      {
        "text": "Broadcasting",
        "isCorrect": false
      },
      {
        "text": "Векторизация",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 85,
    "question": "Как называется механизм NumPy, который «растягивает» меньший массив до формы большего?",
    "answers": [
      {
        "text": "Broadcasting",
        "isCorrect": true
      },
      {
        "text": "Slicing",
        "isCorrect": false
      },
      {
        "text": "Масштабирование",
        "isCorrect": false
      },
      {
        "text": "Индексация",
        "isCorrect": false
      },
      {
        "text": "Транспонирование",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 86,
    "question": "Какая ошибка возникает, если формы массивов несовместимы для broadcasting?",
    "answers": [
      {
        "text": "ValueError",
        "isCorrect": true
      },
      {
        "text": "TypeError",
        "isCorrect": false
      },
      {
        "text": "KeyError",
        "isCorrect": false
      },
      {
        "text": "IndexError",
        "isCorrect": false
      },
      {
        "text": "NameError",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 87,
    "question": "Какая функция NumPy вычисляет медиану?",
    "answers": [
      {
        "text": "np.median()",
        "isCorrect": true
      },
      {
        "text": "np.mean()",
        "isCorrect": false
      },
      {
        "text": "np.std()",
        "isCorrect": false
      },
      {
        "text": "np.sum()",
        "isCorrect": false
      },
      {
        "text": "np.max()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 88,
    "question": "Какая функция NumPy вычисляет стандартное отклонение?",
    "answers": [
      {
        "text": "np.std()",
        "isCorrect": true
      },
      {
        "text": "np.mean()",
        "isCorrect": false
      },
      {
        "text": "np.median()",
        "isCorrect": false
      },
      {
        "text": "np.var_mean()",
        "isCorrect": false
      },
      {
        "text": "np.sum()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 89,
    "question": "Какой параметр статистических функций указывает ось, вдоль которой считать статистику?",
    "answers": [
      {
        "text": "axis",
        "isCorrect": true
      },
      {
        "text": "ndim",
        "isCorrect": false
      },
      {
        "text": "shape",
        "isCorrect": false
      },
      {
        "text": "ddof",
        "isCorrect": false
      },
      {
        "text": "size",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 90,
    "question": "Какая функция фиксирует стартовую точку генератора случайных чисел?",
    "answers": [
      {
        "text": "np.random.seed()",
        "isCorrect": true
      },
      {
        "text": "np.random.rand()",
        "isCorrect": false
      },
      {
        "text": "np.random.randint()",
        "isCorrect": false
      },
      {
        "text": "np.random.normal()",
        "isCorrect": false
      },
      {
        "text": "np.random.start()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 91,
    "question": "Какая функция NumPy вычисляет скалярное произведение двух одномерных массивов?",
    "answers": [
      {
        "text": "np.dot()",
        "isCorrect": true
      },
      {
        "text": "np.matmul()",
        "isCorrect": false
      },
      {
        "text": "np.sum()",
        "isCorrect": false
      },
      {
        "text": "np.mean()",
        "isCorrect": false
      },
      {
        "text": "np.multiply()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 92,
    "question": "Какое значение ddof по умолчанию использует Pandas при вычислении std?",
    "answers": [
      {
        "text": "ddof=1",
        "isCorrect": true
      },
      {
        "text": "ddof=0",
        "isCorrect": false
      },
      {
        "text": "ddof=2",
        "isCorrect": false
      },
      {
        "text": "ddof=-1",
        "isCorrect": false
      },
      {
        "text": "ddof=None",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 93,
    "question": "Что выведет следующий код?\nimport numpy as np\nseq = np.arange(0, 10, 3)\nprint(seq)",
    "answers": [
      {
        "text": "[0 3 6 9]",
        "isCorrect": true
      },
      {
        "text": "[0 3 6]",
        "isCorrect": false
      },
      {
        "text": "[3 6 9]",
        "isCorrect": false
      },
      {
        "text": "[0 3 6 9 12]",
        "isCorrect": false
      },
      {
        "text": "[0. 3.33 6.67 10.]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 94,
    "question": "Что выведет следующий код?\nimport numpy as np\nscores = np.array([85, 78, 92, 90, 67])\nprint(scores[1:4])",
    "answers": [
      {
        "text": "[78 92 90]",
        "isCorrect": true
      },
      {
        "text": "[85 78 92 90]",
        "isCorrect": false
      },
      {
        "text": "[78 92 90 67]",
        "isCorrect": false
      },
      {
        "text": "[85 78 92]",
        "isCorrect": false
      },
      {
        "text": "[92 90 67]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 95,
    "question": "Что выведет следующий код?\nimport numpy as np\nscores = np.array([85, 78, 92, 90, 67])\nprint(scores[scores > 85])",
    "answers": [
      {
        "text": "[92 90]",
        "isCorrect": true
      },
      {
        "text": "[85 92 90]",
        "isCorrect": false
      },
      {
        "text": "[ True False True True False]",
        "isCorrect": false
      },
      {
        "text": "[False False True True False]",
        "isCorrect": false
      },
      {
        "text": "[78 67]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 96,
    "question": "Что выведет следующий код?\nimport numpy as np\ngrades = np.array([[80, 70, 90], [60, 100, 50]])\nprint(grades.mean(axis=1))",
    "answers": [
      {
        "text": "[80. 70.]",
        "isCorrect": true
      },
      {
        "text": "[70. 85. 70.]",
        "isCorrect": false
      },
      {
        "text": "[75.]",
        "isCorrect": false
      },
      {
        "text": "[80. 70. 90.]",
        "isCorrect": false
      },
      {
        "text": "[140. 170. 140.]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 97,
    "question": "Кто и в каком году создал библиотеку Pandas?",
    "answers": [
      {
        "text": "Вес Маккинни, 2008",
        "isCorrect": true
      },
      {
        "text": "Вес Маккинни, 2012",
        "isCorrect": false
      },
      {
        "text": "Джейк Вандер Плас, 2008",
        "isCorrect": false
      },
      {
        "text": "Гвидо ван Россум, 2008",
        "isCorrect": false
      },
      {
        "text": "Джейк Вандер Плас, 2012",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 98,
    "question": "Поверх какой библиотеки построен Pandas?",
    "answers": [
      {
        "text": "NumPy",
        "isCorrect": true
      },
      {
        "text": "Matplotlib",
        "isCorrect": false
      },
      {
        "text": "openpyxl",
        "isCorrect": false
      },
      {
        "text": "scikit-learn",
        "isCorrect": false
      },
      {
        "text": "json",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 99,
    "question": "Какая библиотека нужна Pandas для работы с файлами .xlsx?",
    "answers": [
      {
        "text": "openpyxl",
        "isCorrect": true
      },
      {
        "text": "numpy",
        "isCorrect": false
      },
      {
        "text": "json",
        "isCorrect": false
      },
      {
        "text": "StringIO",
        "isCorrect": false
      },
      {
        "text": "matplotlib",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 100,
    "question": "Что в Pandas называется Series?",
    "answers": [
      {
        "text": "Одномерный помеченный массив",
        "isCorrect": true
      },
      {
        "text": "Двумерная таблица с метками",
        "isCorrect": false
      },
      {
        "text": "Список словарей Python",
        "isCorrect": false
      },
      {
        "text": "Неупорядоченный набор меток",
        "isCorrect": false
      },
      {
        "text": "Файл с разделителями",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 101,
    "question": "Какой атрибут Series хранит метки?",
    "answers": [
      {
        "text": ".index",
        "isCorrect": true
      },
      {
        "text": ".values",
        "isCorrect": false
      },
      {
        "text": ".dtype",
        "isCorrect": false
      },
      {
        "text": ".name",
        "isCorrect": false
      },
      {
        "text": ".columns",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 102,
    "question": "Что становится индексом при создании Series из словаря?",
    "answers": [
      {
        "text": "Ключи словаря",
        "isCorrect": true
      },
      {
        "text": "Значения словаря",
        "isCorrect": false
      },
      {
        "text": "Позиции 0, 1, 2",
        "isCorrect": false
      },
      {
        "text": "Имя серии",
        "isCorrect": false
      },
      {
        "text": "Тип данных",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 103,
    "question": "Чем loc отличается от iloc?",
    "answers": [
      {
        "text": "loc работает с метками, iloc с позициями",
        "isCorrect": true
      },
      {
        "text": "loc работает с позициями, iloc с метками",
        "isCorrect": false
      },
      {
        "text": "loc выбирает столбцы, iloc выбирает строки",
        "isCorrect": false
      },
      {
        "text": "loc сортирует данные, iloc фильтрует их",
        "isCorrect": false
      },
      {
        "text": "loc удаляет пропуски, iloc заполняет их",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 104,
    "question": "Какими операторами объединяют условия булевой маски в Pandas?",
    "answers": [
      {
        "text": "& и |",
        "isCorrect": true
      },
      {
        "text": "and и or",
        "isCorrect": false
      },
      {
        "text": "&& и ||",
        "isCorrect": false
      },
      {
        "text": "+ и -",
        "isCorrect": false
      },
      {
        "text": "== и !=",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 105,
    "question": "Что получается при сложении двух Series там, где метка есть только в одной серии?",
    "answers": [
      {
        "text": "NaN",
        "isCorrect": true
      },
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "Значение из одной серии",
        "isCorrect": false
      },
      {
        "text": "Ошибка KeyError",
        "isCorrect": false
      },
      {
        "text": "Пустая строка",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 106,
    "question": "Какой параметр метода add() заполняет отсутствующие метки при сложении серий?",
    "answers": [
      {
        "text": "fill_value",
        "isCorrect": true
      },
      {
        "text": "na_values",
        "isCorrect": false
      },
      {
        "text": "fillna",
        "isCorrect": false
      },
      {
        "text": "default",
        "isCorrect": false
      },
      {
        "text": "skipna",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 107,
    "question": "Какой метод Series удаляет пропуски?",
    "answers": [
      {
        "text": "dropna()",
        "isCorrect": true
      },
      {
        "text": "fillna()",
        "isCorrect": false
      },
      {
        "text": "isna()",
        "isCorrect": false
      },
      {
        "text": "notna()",
        "isCorrect": false
      },
      {
        "text": "unique()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 108,
    "question": "Какой метод Series возвращает частоты значений?",
    "answers": [
      {
        "text": "value_counts()",
        "isCorrect": true
      },
      {
        "text": "unique()",
        "isCorrect": false
      },
      {
        "text": "describe()",
        "isCorrect": false
      },
      {
        "text": "sort_values()",
        "isCorrect": false
      },
      {
        "text": "count_values()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 109,
    "question": "Что в Pandas называется DataFrame?",
    "answers": [
      {
        "text": "Двумерная таблица с метками строк и столбцов",
        "isCorrect": true
      },
      {
        "text": "Одномерный массив значений с общим индексом",
        "isCorrect": false
      },
      {
        "text": "Список словарей с одинаковым набором ключей",
        "isCorrect": false
      },
      {
        "text": "Однородный массив NumPy без меток и имён",
        "isCorrect": false
      },
      {
        "text": "Текстовый файл со значениями и разделителями",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 110,
    "question": "Какой атрибут DataFrame содержит названия столбцов?",
    "answers": [
      {
        "text": ".columns",
        "isCorrect": true
      },
      {
        "text": ".index",
        "isCorrect": false
      },
      {
        "text": ".values",
        "isCorrect": false
      },
      {
        "text": ".dtypes",
        "isCorrect": false
      },
      {
        "text": ".shape",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 111,
    "question": "Что возвращает df[[\"name\", \"age\"]] с двойными скобками?",
    "answers": [
      {
        "text": "DataFrame",
        "isCorrect": true
      },
      {
        "text": "Series",
        "isCorrect": false
      },
      {
        "text": "Список",
        "isCorrect": false
      },
      {
        "text": "Кортеж",
        "isCorrect": false
      },
      {
        "text": "Массив NumPy",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 112,
    "question": "Какой метод DataFrame выводит последние строки таблицы?",
    "answers": [
      {
        "text": "tail()",
        "isCorrect": true
      },
      {
        "text": "head()",
        "isCorrect": false
      },
      {
        "text": "info()",
        "isCorrect": false
      },
      {
        "text": "describe()",
        "isCorrect": false
      },
      {
        "text": "shape",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 113,
    "question": "Какой параметр read_csv задаёт разделитель?",
    "answers": [
      {
        "text": "sep",
        "isCorrect": true
      },
      {
        "text": "encoding",
        "isCorrect": false
      },
      {
        "text": "header",
        "isCorrect": false
      },
      {
        "text": "names",
        "isCorrect": false
      },
      {
        "text": "usecols",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 114,
    "question": "Какую кодировку часто имеют CSV-файлы из русскоязычного Excel?",
    "answers": [
      {
        "text": "cp1251",
        "isCorrect": true
      },
      {
        "text": "utf-16",
        "isCorrect": false
      },
      {
        "text": "ascii",
        "isCorrect": false
      },
      {
        "text": "latin-1",
        "isCorrect": false
      },
      {
        "text": "koi8-r",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 115,
    "question": "Какая функция разворачивает вложенный JSON в плоскую таблицу?",
    "answers": [
      {
        "text": "pd.json_normalize()",
        "isCorrect": true
      },
      {
        "text": "pd.read_json()",
        "isCorrect": false
      },
      {
        "text": "pd.json_flatten()",
        "isCorrect": false
      },
      {
        "text": "pd.normalize_json()",
        "isCorrect": false
      },
      {
        "text": "df.to_json()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 116,
    "question": "Для чего при записи в файл указывают index=False?",
    "answers": [
      {
        "text": "Чтобы не записывать индекс в файл",
        "isCorrect": true
      },
      {
        "text": "Чтобы сохранить кириллицу без кодов",
        "isCorrect": false
      },
      {
        "text": "Чтобы записать все листы Excel",
        "isCorrect": false
      },
      {
        "text": "Чтобы удалить пропуски перед записью",
        "isCorrect": false
      },
      {
        "text": "Чтобы отсортировать строки по индексу",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 117,
    "question": "Что выведет следующий код?\nimport pandas as pd\ns = pd.Series([10, 20, 30, 40], index=[\"a\", \"b\", \"c\", \"d\"])\nprint(s.loc[\"b\":\"c\"].sum(), s.iloc[1:3].sum())",
    "answers": [
      {
        "text": "50 50",
        "isCorrect": true
      },
      {
        "text": "50 30",
        "isCorrect": false
      },
      {
        "text": "90 50",
        "isCorrect": false
      },
      {
        "text": "30 50",
        "isCorrect": false
      },
      {
        "text": "90 90",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 118,
    "question": "Что выведет следующий код?\nimport pandas as pd\na = pd.Series([1, 2, 3], index=[\"x\", \"y\", \"z\"])\nb = pd.Series([10, 20, 30], index=[\"y\", \"z\", \"w\"])\nprint((a + b)[\"z\"])",
    "answers": [
      {
        "text": "23.0",
        "isCorrect": true
      },
      {
        "text": "33.0",
        "isCorrect": false
      },
      {
        "text": "13.0",
        "isCorrect": false
      },
      {
        "text": "nan",
        "isCorrect": false
      },
      {
        "text": "22.0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 119,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\na = pd.Series([1, 2, 3], index=[\"x\", \"y\", \"z\"])\nb = pd.Series([10, 20, 30], index=[\"y\", \"z\", \"w\"])\nprint(a.add(b, fill_value=0).sum())",
    "answers": [
      {
        "text": "66.0",
        "isCorrect": true
      },
      {
        "text": "35.0",
        "isCorrect": false
      },
      {
        "text": "60.0",
        "isCorrect": false
      },
      {
        "text": "6.0",
        "isCorrect": false
      },
      {
        "text": "nan",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 120,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\ns = pd.Series([10, 20, 30, 40])\nprint(s[(s > 15) & (s < 40)].sum())",
    "answers": [
      {
        "text": "50",
        "isCorrect": true
      },
      {
        "text": "90",
        "isCorrect": false
      },
      {
        "text": "70",
        "isCorrect": false
      },
      {
        "text": "30",
        "isCorrect": false
      },
      {
        "text": "100",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 121,
    "question": "С какой программой обычно сравнивают Pandas, говоря, что он позволяет командами делать то, что там делают мышкой?",
    "answers": [
      {
        "text": "С Excel внутри Python",
        "isCorrect": true
      },
      {
        "text": "С Word внутри Python",
        "isCorrect": false
      },
      {
        "text": "С базой данных SQL",
        "isCorrect": false
      },
      {
        "text": "С браузером Google Colab",
        "isCorrect": false
      },
      {
        "text": "С калькулятором NumPy",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 122,
    "question": "Что такое Series в Pandas?",
    "answers": [
      {
        "text": "Список значений, у каждого из которых есть подпись",
        "isCorrect": true
      },
      {
        "text": "Таблица со строками и столбцами, как лист Excel",
        "isCorrect": false
      },
      {
        "text": "Файл, где значения разделены запятыми",
        "isCorrect": false
      },
      {
        "text": "Список названий столбцов таблицы",
        "isCorrect": false
      },
      {
        "text": "Сводка о типах данных и пропусках",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 123,
    "question": "Какая команда показывает размер таблицы в виде (строк, столбцов)?",
    "answers": [
      {
        "text": "df.shape",
        "isCorrect": true
      },
      {
        "text": "df.info()",
        "isCorrect": false
      },
      {
        "text": "df.columns",
        "isCorrect": false
      },
      {
        "text": "df.head()",
        "isCorrect": false
      },
      {
        "text": "df.describe()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 124,
    "question": "Какую команду нужно выполнить, если при чтении CSV вся таблица «слиплась» в один столбец?",
    "answers": [
      {
        "text": "pd.read_csv('data.csv', sep=';')",
        "isCorrect": true
      },
      {
        "text": "pd.read_csv('data.csv', encoding='cp1251')",
        "isCorrect": false
      },
      {
        "text": "pd.read_csv('data.csv', index=False)",
        "isCorrect": false
      },
      {
        "text": "pd.read_csv('data.csv', header=None)",
        "isCorrect": false
      },
      {
        "text": "pd.read_csv('data.csv', names=';')",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 125,
    "question": "Что оставляет параметр force_ascii=False при сохранении в JSON?",
    "answers": [
      {
        "text": "Русские буквы читаемыми",
        "isCorrect": true
      },
      {
        "text": "Номера строк в файле",
        "isCorrect": false
      },
      {
        "text": "Только первый лист таблицы",
        "isCorrect": false
      },
      {
        "text": "Только числовые столбцы",
        "isCorrect": false
      },
      {
        "text": "Пропуски в виде нулей",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 126,
    "question": "Что называется меткой строки в DataFrame?",
    "answers": [
      {
        "text": "То, что написано на ярлыке строки",
        "isCorrect": true
      },
      {
        "text": "Порядковый номер строки с нуля",
        "isCorrect": false
      },
      {
        "text": "Название столбца таблицы",
        "isCorrect": false
      },
      {
        "text": "Значение в первой ячейке строки",
        "isCorrect": false
      },
      {
        "text": "Тип данных строки",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 127,
    "question": "Что называется позицией строки в DataFrame?",
    "answers": [
      {
        "text": "Какая это по счёту строка, считая с нуля",
        "isCorrect": true
      },
      {
        "text": "То, что написано на ярлыке строки",
        "isCorrect": false
      },
      {
        "text": "Название первого столбца таблицы",
        "isCorrect": false
      },
      {
        "text": "Количество строк во всей таблице данных",
        "isCorrect": false
      },
      {
        "text": "Метка строки после сортировки",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 128,
    "question": "Какой инструмент Pandas выбирает строки по меткам?",
    "answers": [
      {
        "text": "loc",
        "isCorrect": true
      },
      {
        "text": "iloc",
        "isCorrect": false
      },
      {
        "text": "isin",
        "isCorrect": false
      },
      {
        "text": "nlargest",
        "isCorrect": false
      },
      {
        "text": "sort_values",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 129,
    "question": "Какой инструмент Pandas выбирает строки по позициям?",
    "answers": [
      {
        "text": "iloc",
        "isCorrect": true
      },
      {
        "text": "loc",
        "isCorrect": false
      },
      {
        "text": "between",
        "isCorrect": false
      },
      {
        "text": "set_index",
        "isCorrect": false
      },
      {
        "text": "reset_index",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 130,
    "question": "Какие строки вернёт df.loc[1:3]?",
    "answers": [
      {
        "text": "Строки с метками 1, 2 и 3",
        "isCorrect": true
      },
      {
        "text": "Строки с метками 1 и 2",
        "isCorrect": false
      },
      {
        "text": "Строки с метками 2 и 3",
        "isCorrect": false
      },
      {
        "text": "Строки с метками 0, 1, 2 и 3",
        "isCorrect": false
      },
      {
        "text": "Только строку с меткой 3",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 131,
    "question": "Что выдаст iloc['Вера'] после df.set_index('name')?",
    "answers": [
      {
        "text": "Ошибку",
        "isCorrect": true
      },
      {
        "text": "Строку Веры",
        "isCorrect": false
      },
      {
        "text": "Пустую таблицу",
        "isCorrect": false
      },
      {
        "text": "Значение NaN",
        "isCorrect": false
      },
      {
        "text": "Первую строку",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 132,
    "question": "Каким знаком в условии фильтрации проверяется равенство?",
    "answers": [
      {
        "text": "==",
        "isCorrect": true
      },
      {
        "text": "=",
        "isCorrect": false
      },
      {
        "text": "!=",
        "isCorrect": false
      },
      {
        "text": ">=",
        "isCorrect": false
      },
      {
        "text": ":=",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 133,
    "question": "Какой оператор Pandas означает «не» в условии фильтрации?",
    "answers": [
      {
        "text": "~",
        "isCorrect": true
      },
      {
        "text": "!",
        "isCorrect": false
      },
      {
        "text": "&",
        "isCorrect": false
      },
      {
        "text": "|",
        "isCorrect": false
      },
      {
        "text": "not",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 134,
    "question": "Какой метод отбирает строки, где город входит в заданный список?",
    "answers": [
      {
        "text": "isin()",
        "isCorrect": true
      },
      {
        "text": "between()",
        "isCorrect": false
      },
      {
        "text": "startswith()",
        "isCorrect": false
      },
      {
        "text": "isna()",
        "isCorrect": false
      },
      {
        "text": "nlargest()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 135,
    "question": "Какой метод отбирает значения в диапазоне включительно, например возраст от 25 до 35?",
    "answers": [
      {
        "text": "between()",
        "isCorrect": true
      },
      {
        "text": "isin()",
        "isCorrect": false
      },
      {
        "text": "nsmallest()",
        "isCorrect": false
      },
      {
        "text": "sort_values()",
        "isCorrect": false
      },
      {
        "text": "startswith()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 136,
    "question": "Какой параметр sort_values задаёт сортировку по убыванию?",
    "answers": [
      {
        "text": "ascending=False",
        "isCorrect": true
      },
      {
        "text": "ascending=True",
        "isCorrect": false
      },
      {
        "text": "reverse=True",
        "isCorrect": false
      },
      {
        "text": "descending=True",
        "isCorrect": false
      },
      {
        "text": "drop=True",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 137,
    "question": "Какая запись сбрасывает метки после сортировки и нумерует строки с нуля?",
    "answers": [
      {
        "text": "reset_index(drop=True)",
        "isCorrect": true
      },
      {
        "text": "set_index('name')",
        "isCorrect": false
      },
      {
        "text": "sort_index()",
        "isCorrect": false
      },
      {
        "text": "reset_index(ascending=False)",
        "isCorrect": false
      },
      {
        "text": "set_index(drop=True)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 138,
    "question": "Меняет ли sort_values исходную таблицу?",
    "answers": [
      {
        "text": "Нет, возвращает новую таблицу",
        "isCorrect": true
      },
      {
        "text": "Да, всегда меняет исходную",
        "isCorrect": false
      },
      {
        "text": "Да, если указать ascending=False",
        "isCorrect": false
      },
      {
        "text": "Нет, но удаляет индекс",
        "isCorrect": false
      },
      {
        "text": "Да, если в таблице есть пропуски",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 139,
    "question": "Какой метод возвращает N строк с наибольшими значениями столбца?",
    "answers": [
      {
        "text": "nlargest()",
        "isCorrect": true
      },
      {
        "text": "nsmallest()",
        "isCorrect": false
      },
      {
        "text": "head()",
        "isCorrect": false
      },
      {
        "text": "max()",
        "isCorrect": false
      },
      {
        "text": "top()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 140,
    "question": "Какая запись правильно обнуляет зарплату у сотрудников старше 30?",
    "answers": [
      {
        "text": "df.loc[df['age'] > 30, 'salary'] = 0",
        "isCorrect": true
      },
      {
        "text": "df[df['age'] > 30]['salary'] = 0",
        "isCorrect": false
      },
      {
        "text": "df.iloc[df['age'] > 30, 'salary'] = 0",
        "isCorrect": false
      },
      {
        "text": "df['salary'][df['age'] > 30] == 0",
        "isCorrect": false
      },
      {
        "text": "df.loc[df['age'] > 30]['salary'] == 0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 141,
    "question": "Сколько строк выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'name': ['Аня', 'Борис', 'Вера', 'Глеб', 'Дина'],\n    'age': [23, 31, 28, 45, 36],\n    'city': ['Москва', 'Казань', 'Омск', 'Москва', 'Казань']\n})\nprint(len(df[(df['age'] > 25) & (df['city'] == 'Москва')]))",
    "answers": [
      {
        "text": "1",
        "isCorrect": true
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 142,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'name': ['Аня', 'Борис', 'Вера', 'Глеб', 'Дина'],\n    'age': [23, 31, 28, 45, 36]\n})\nprint(list(df.loc[1:3, 'name']), list(df.iloc[1:3, 0]))",
    "answers": [
      {
        "text": "['Борис', 'Вера', 'Глеб'] ['Борис', 'Вера']",
        "isCorrect": true
      },
      {
        "text": "['Борис', 'Вера'] ['Борис', 'Вера', 'Глеб']",
        "isCorrect": false
      },
      {
        "text": "['Борис', 'Вера'] ['Борис', 'Вера']",
        "isCorrect": false
      },
      {
        "text": "['Борис', 'Вера', 'Глеб'] ['Борис', 'Вера', 'Глеб']",
        "isCorrect": false
      },
      {
        "text": "['Аня', 'Борис', 'Вера'] ['Борис', 'Вера']",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 143,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'name': ['Аня', 'Борис', 'Вера', 'Глеб', 'Дина'],\n    'salary': [90000, 120000, 70000, 200000, 110000]\n})\nprint(list(df.nsmallest(2, 'salary')['name']))",
    "answers": [
      {
        "text": "['Вера', 'Аня']",
        "isCorrect": true
      },
      {
        "text": "['Глеб', 'Борис']",
        "isCorrect": false
      },
      {
        "text": "['Аня', 'Вера']",
        "isCorrect": false
      },
      {
        "text": "['Аня', 'Борис']",
        "isCorrect": false
      },
      {
        "text": "['Вера', 'Дина']",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 144,
    "question": "Какой принцип описывает чувствительность моделей к качеству входных данных?",
    "answers": [
      {
        "text": "Garbage in — garbage out",
        "isCorrect": true
      },
      {
        "text": "Copy-on-Write",
        "isCorrect": false
      },
      {
        "text": "Missing Completely At Random",
        "isCorrect": false
      },
      {
        "text": "First in — first out",
        "isCorrect": false
      },
      {
        "text": "Divide and conquer",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 145,
    "question": "Какой маркер пропуска используется для дат и времени в pandas?",
    "answers": [
      {
        "text": "pd.NaT",
        "isCorrect": true
      },
      {
        "text": "np.nan",
        "isCorrect": false
      },
      {
        "text": "None",
        "isCorrect": false
      },
      {
        "text": "pd.NA",
        "isCorrect": false
      },
      {
        "text": "pd.NaD",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 146,
    "question": "Какой маркер пропуска используется в nullable-типах Int64, string и boolean?",
    "answers": [
      {
        "text": "pd.NA",
        "isCorrect": true
      },
      {
        "text": "pd.NaT",
        "isCorrect": false
      },
      {
        "text": "np.nan",
        "isCorrect": false
      },
      {
        "text": "None",
        "isCorrect": false
      },
      {
        "text": "np.inf",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 147,
    "question": "Что даёт сравнение np.nan == np.nan?",
    "answers": [
      {
        "text": "False",
        "isCorrect": true
      },
      {
        "text": "True",
        "isCorrect": false
      },
      {
        "text": "NaN",
        "isCorrect": false
      },
      {
        "text": "None",
        "isCorrect": false
      },
      {
        "text": "Ошибку",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 148,
    "question": "Как называется механизм пропусков, при котором пропуск не зависит ни от каких данных?",
    "answers": [
      {
        "text": "MCAR",
        "isCorrect": true
      },
      {
        "text": "MAR",
        "isCorrect": false
      },
      {
        "text": "MNAR",
        "isCorrect": false
      },
      {
        "text": "NaT",
        "isCorrect": false
      },
      {
        "text": "NA",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 149,
    "question": "Как называется механизм, при котором пропуск зависит от самого пропущенного значения?",
    "answers": [
      {
        "text": "MNAR",
        "isCorrect": true
      },
      {
        "text": "MAR",
        "isCorrect": false
      },
      {
        "text": "MCAR",
        "isCorrect": false
      },
      {
        "text": "NaN",
        "isCorrect": false
      },
      {
        "text": "NaT",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 150,
    "question": "Какой метод является синонимом isna()?",
    "answers": [
      {
        "text": "isnull()",
        "isCorrect": true
      },
      {
        "text": "notnull()",
        "isCorrect": false
      },
      {
        "text": "dropna()",
        "isCorrect": false
      },
      {
        "text": "fillna()",
        "isCorrect": false
      },
      {
        "text": "notna()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 151,
    "question": "Какой параметр dropna() оставляет строки, где не меньше n непустых значений?",
    "answers": [
      {
        "text": "thresh",
        "isCorrect": true
      },
      {
        "text": "subset",
        "isCorrect": false
      },
      {
        "text": "how",
        "isCorrect": false
      },
      {
        "text": "axis",
        "isCorrect": false
      },
      {
        "text": "keep",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 152,
    "question": "Какой параметр dropna() учитывает пропуски только в указанных столбцах?",
    "answers": [
      {
        "text": "subset",
        "isCorrect": true
      },
      {
        "text": "thresh",
        "isCorrect": false
      },
      {
        "text": "how",
        "isCorrect": false
      },
      {
        "text": "axis",
        "isCorrect": false
      },
      {
        "text": "errors",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 153,
    "question": "Какой метод протягивает последнее известное значение вперёд?",
    "answers": [
      {
        "text": "ffill()",
        "isCorrect": true
      },
      {
        "text": "bfill()",
        "isCorrect": false
      },
      {
        "text": "interpolate()",
        "isCorrect": false
      },
      {
        "text": "fillna(0)",
        "isCorrect": false
      },
      {
        "text": "replace()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 154,
    "question": "Какой метод заполняет пропуски линейной интерполяцией между соседними значениями?",
    "answers": [
      {
        "text": "interpolate()",
        "isCorrect": true
      },
      {
        "text": "ffill()",
        "isCorrect": false
      },
      {
        "text": "bfill()",
        "isCorrect": false
      },
      {
        "text": "median()",
        "isCorrect": false
      },
      {
        "text": "rolling_mean()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 155,
    "question": "Каким значением обычно заполняют пропуски в категориальных столбцах?",
    "answers": [
      {
        "text": "Модой",
        "isCorrect": true
      },
      {
        "text": "Средним",
        "isCorrect": false
      },
      {
        "text": "Медианой",
        "isCorrect": false
      },
      {
        "text": "Нулём",
        "isCorrect": false
      },
      {
        "text": "Интерполяцией",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 156,
    "question": "Какой режим действует в pandas 3.0 по умолчанию, из-за чего inplace=True на срезе не меняет исходный объект?",
    "answers": [
      {
        "text": "Copy-on-Write",
        "isCorrect": true
      },
      {
        "text": "Garbage in — garbage out",
        "isCorrect": false
      },
      {
        "text": "Missing At Random",
        "isCorrect": false
      },
      {
        "text": "Chunked Reading",
        "isCorrect": false
      },
      {
        "text": "Lazy Evaluation",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 157,
    "question": "Как называются дубликаты, у которых совпадают только ключевые поля, например id?",
    "answers": [
      {
        "text": "Частичные дубликаты",
        "isCorrect": true
      },
      {
        "text": "Полные дубликаты",
        "isCorrect": false
      },
      {
        "text": "Скрытые пропуски",
        "isCorrect": false
      },
      {
        "text": "Маскированные значения",
        "isCorrect": false
      },
      {
        "text": "Категориальные дубликаты",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 158,
    "question": "Какое значение параметра keep помечает все повторяющиеся строки, включая первую?",
    "answers": [
      {
        "text": "keep=False",
        "isCorrect": true
      },
      {
        "text": "keep=\"first\"",
        "isCorrect": false
      },
      {
        "text": "keep=\"last\"",
        "isCorrect": false
      },
      {
        "text": "keep=True",
        "isCorrect": false
      },
      {
        "text": "keep=\"all\"",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 159,
    "question": "Какой метод удаляет дубликаты строк?",
    "answers": [
      {
        "text": "drop_duplicates()",
        "isCorrect": true
      },
      {
        "text": "duplicated()",
        "isCorrect": false
      },
      {
        "text": "dropna()",
        "isCorrect": false
      },
      {
        "text": "remove_duplicates()",
        "isCorrect": false
      },
      {
        "text": "unique()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 160,
    "question": "Какой тип позволяет хранить целые числа вместе с пропусками?",
    "answers": [
      {
        "text": "Int64",
        "isCorrect": true
      },
      {
        "text": "int64",
        "isCorrect": false
      },
      {
        "text": "int32",
        "isCorrect": false
      },
      {
        "text": "float64",
        "isCorrect": false
      },
      {
        "text": "category",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 161,
    "question": "Что делает параметр errors=\"coerce\" в pd.to_numeric?",
    "answers": [
      {
        "text": "Заменяет непреобразуемые значения на NaN",
        "isCorrect": true
      },
      {
        "text": "Выбрасывает ошибку при первом сбое",
        "isCorrect": false
      },
      {
        "text": "Удаляет строки с текстовыми значениями",
        "isCorrect": false
      },
      {
        "text": "Заменяет текстовые значения нулями",
        "isCorrect": false
      },
      {
        "text": "Оставляет непреобразуемые значения строками",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 162,
    "question": "Что происходит в map() со значениями, которых нет в словаре?",
    "answers": [
      {
        "text": "Превращаются в NaN",
        "isCorrect": true
      },
      {
        "text": "Остаются без изменений",
        "isCorrect": false
      },
      {
        "text": "Превращаются в 0",
        "isCorrect": false
      },
      {
        "text": "Удаляются из Series",
        "isCorrect": false
      },
      {
        "text": "Вызывают ошибку KeyError",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 163,
    "question": "Какой метод заменяет только перечисленные значения, а остальные оставляет без изменений?",
    "answers": [
      {
        "text": "replace()",
        "isCorrect": true
      },
      {
        "text": "map()",
        "isCorrect": false
      },
      {
        "text": "apply()",
        "isCorrect": false
      },
      {
        "text": "astype()",
        "isCorrect": false
      },
      {
        "text": "fillna()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 164,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    \"id\": [1, 2, 3, 4, 4, 5],\n    \"name\": [\"Айдар\", \"Мадина\", \"Алия\", \"Данияр\", \"Данияр\", \"Ерлан\"]\n})\nprint(\n    df.duplicated().sum(),\n    df.duplicated(keep=False).sum()\n)",
    "answers": [
      {
        "text": "1 2",
        "isCorrect": true
      },
      {
        "text": "2 1",
        "isCorrect": false
      },
      {
        "text": "1 1",
        "isCorrect": false
      },
      {
        "text": "2 2",
        "isCorrect": false
      },
      {
        "text": "0 2",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 165,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\nsalary = pd.Series([\n    \"350000\",\n    \"420000\",\n    \"unknown\",\n    \"390000\",\n    \"-\"\n])\nsalary = pd.to_numeric(salary, errors=\"coerce\")\nprint(salary.isnull().sum())",
    "answers": [
      {
        "text": "2",
        "isCorrect": true
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "5",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 166,
    "question": "Что выведет следующий код?\nimport pandas as pd\ngender = pd.Series([\"М\", \"Ж\", \"М\", \"Ж\", \"Н\"])\nprint(gender.map({\"М\": 0, \"Ж\": 1}).sum())",
    "answers": [
      {
        "text": "2.0",
        "isCorrect": true
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "3.0",
        "isCorrect": false
      },
      {
        "text": "4.0",
        "isCorrect": false
      },
      {
        "text": "nan",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 167,
    "question": "Из каких трёх шагов состоит работа groupby?",
    "answers": [
      {
        "text": "split, apply, combine",
        "isCorrect": true
      },
      {
        "text": "sort, filter, merge",
        "isCorrect": false
      },
      {
        "text": "load, clean, save",
        "isCorrect": false
      },
      {
        "text": "split, sort, join",
        "isCorrect": false
      },
      {
        "text": "group, count, print",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 168,
    "question": "Какой оператор SQL соответствует groupby в pandas?",
    "answers": [
      {
        "text": "GROUP BY",
        "isCorrect": true
      },
      {
        "text": "ORDER BY",
        "isCorrect": false
      },
      {
        "text": "WHERE",
        "isCorrect": false
      },
      {
        "text": "JOIN",
        "isCorrect": false
      },
      {
        "text": "HAVING",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 169,
    "question": "Какая операция считает одно число на группу и даёт одну строку на группу?",
    "answers": [
      {
        "text": "Агрегация (agg)",
        "isCorrect": true
      },
      {
        "text": "Трансформация (transform)",
        "isCorrect": false
      },
      {
        "text": "Фильтрация (filter)",
        "isCorrect": false
      },
      {
        "text": "Перестройка (melt)",
        "isCorrect": false
      },
      {
        "text": "Сортировка (sort)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 170,
    "question": "Какая операция возвращает результат той же длины, что исходная таблица?",
    "answers": [
      {
        "text": "transform",
        "isCorrect": true
      },
      {
        "text": "agg",
        "isCorrect": false
      },
      {
        "text": "filter",
        "isCorrect": false
      },
      {
        "text": "crosstab",
        "isCorrect": false
      },
      {
        "text": "size",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 171,
    "question": "Какая операция отбрасывает группы целиком по условию?",
    "answers": [
      {
        "text": "filter",
        "isCorrect": true
      },
      {
        "text": "transform",
        "isCorrect": false
      },
      {
        "text": "agg",
        "isCorrect": false
      },
      {
        "text": "unstack",
        "isCorrect": false
      },
      {
        "text": "cumsum",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 172,
    "question": "Какой метод объекта группировки показывает, сколько строк в каждой группе?",
    "answers": [
      {
        "text": "size()",
        "isCorrect": true
      },
      {
        "text": "count()",
        "isCorrect": false
      },
      {
        "text": "groups",
        "isCorrect": false
      },
      {
        "text": "get_group()",
        "isCorrect": false
      },
      {
        "text": "nunique()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 173,
    "question": "Какой метод возвращает строки одной группы, например 'Юг'?",
    "answers": [
      {
        "text": "get_group()",
        "isCorrect": true
      },
      {
        "text": "groups",
        "isCorrect": false
      },
      {
        "text": "size()",
        "isCorrect": false
      },
      {
        "text": "head()",
        "isCorrect": false
      },
      {
        "text": "filter()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 174,
    "question": "Какой параметр groupby оставляет ключи обычными столбцами, а не индексом?",
    "answers": [
      {
        "text": "as_index=False",
        "isCorrect": true
      },
      {
        "text": "sort=False",
        "isCorrect": false
      },
      {
        "text": "dropna=False",
        "isCorrect": false
      },
      {
        "text": "observed=True",
        "isCorrect": false
      },
      {
        "text": "group_keys=False",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 175,
    "question": "Какой параметр groupby сохраняет группу с пропуском (NaN) в ключе?",
    "answers": [
      {
        "text": "dropna=False",
        "isCorrect": true
      },
      {
        "text": "as_index=False",
        "isCorrect": false
      },
      {
        "text": "sort=False",
        "isCorrect": false
      },
      {
        "text": "observed=True",
        "isCorrect": false
      },
      {
        "text": "fill_value=0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 176,
    "question": "Чем count отличается от size при агрегации?",
    "answers": [
      {
        "text": "count считает непропущенные значения, size считает все строки",
        "isCorrect": true
      },
      {
        "text": "count считает все строки, size считает непропущенные значения",
        "isCorrect": false
      },
      {
        "text": "count считает уникальные значения, size считает все строки",
        "isCorrect": false
      },
      {
        "text": "count считает число групп, size считает число столбцов",
        "isCorrect": false
      },
      {
        "text": "count работает только с числами, size только со строками",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 177,
    "question": "Какой параметр agg добавляют, чтобы считать статистику только по числовым столбцам?",
    "answers": [
      {
        "text": "numeric_only=True",
        "isCorrect": true
      },
      {
        "text": "observed=True",
        "isCorrect": false
      },
      {
        "text": "as_index=False",
        "isCorrect": false
      },
      {
        "text": "dropna=True",
        "isCorrect": false
      },
      {
        "text": "margins=True",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 178,
    "question": "Какой метод группировки вычисляет накопленную сумму внутри группы?",
    "answers": [
      {
        "text": "cumsum()",
        "isCorrect": true
      },
      {
        "text": "sum()",
        "isCorrect": false
      },
      {
        "text": "rank()",
        "isCorrect": false
      },
      {
        "text": "transform('sum')",
        "isCorrect": false
      },
      {
        "text": "nth()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 179,
    "question": "Какой метод берёт строку с номером k из каждой группы?",
    "answers": [
      {
        "text": "nth(k)",
        "isCorrect": true
      },
      {
        "text": "head(k)",
        "isCorrect": false
      },
      {
        "text": "tail(k)",
        "isCorrect": false
      },
      {
        "text": "get_group(k)",
        "isCorrect": false
      },
      {
        "text": "size(k)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 180,
    "question": "Какая функция агрегации используется в pivot_table по умолчанию?",
    "answers": [
      {
        "text": "mean",
        "isCorrect": true
      },
      {
        "text": "sum",
        "isCorrect": false
      },
      {
        "text": "count",
        "isCorrect": false
      },
      {
        "text": "median",
        "isCorrect": false
      },
      {
        "text": "max",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 181,
    "question": "Какой параметр pivot_table добавляет итоговые строку и столбец?",
    "answers": [
      {
        "text": "margins",
        "isCorrect": true
      },
      {
        "text": "fill_value",
        "isCorrect": false
      },
      {
        "text": "aggfunc",
        "isCorrect": false
      },
      {
        "text": "values",
        "isCorrect": false
      },
      {
        "text": "columns",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 182,
    "question": "Как подписаны итоговые строка и столбец pivot_table, если не указать margins_name?",
    "answers": [
      {
        "text": "All",
        "isCorrect": true
      },
      {
        "text": "Итого",
        "isCorrect": false
      },
      {
        "text": "Total",
        "isCorrect": false
      },
      {
        "text": "Sum",
        "isCorrect": false
      },
      {
        "text": "None",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 183,
    "question": "Какой метод переносит внутренний уровень индекса в столбцы?",
    "answers": [
      {
        "text": "unstack()",
        "isCorrect": true
      },
      {
        "text": "stack()",
        "isCorrect": false
      },
      {
        "text": "melt()",
        "isCorrect": false
      },
      {
        "text": "pivot()",
        "isCorrect": false
      },
      {
        "text": "reset_index()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 184,
    "question": "Какая функция превращает широкую таблицу в длинную?",
    "answers": [
      {
        "text": "melt",
        "isCorrect": true
      },
      {
        "text": "pivot",
        "isCorrect": false
      },
      {
        "text": "pivot_table",
        "isCorrect": false
      },
      {
        "text": "unstack",
        "isCorrect": false
      },
      {
        "text": "crosstab",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 185,
    "question": "Почему pivot выдаёт ошибку на данных с повторами пары «строка, столбец»?",
    "answers": [
      {
        "text": "Он только перестраивает таблицу и не агрегирует повторы",
        "isCorrect": true
      },
      {
        "text": "Он агрегирует повторы только функцией mean и без итогов",
        "isCorrect": false
      },
      {
        "text": "Он требует указать параметр margins=True для повторов",
        "isCorrect": false
      },
      {
        "text": "Он работает только с числовыми столбцами без пропусков",
        "isCorrect": false
      },
      {
        "text": "Он удаляет строки с пропусками в ключе до перестройки",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 186,
    "question": "Что по умолчанию считает pd.crosstab для двух признаков?",
    "answers": [
      {
        "text": "Количество каждой комбинации",
        "isCorrect": true
      },
      {
        "text": "Сумму значений по комбинациям",
        "isCorrect": false
      },
      {
        "text": "Среднее значение по комбинациям",
        "isCorrect": false
      },
      {
        "text": "Долю каждой строки в итоге",
        "isCorrect": false
      },
      {
        "text": "Число уникальных значений",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 187,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'region': ['Север', 'Юг', 'Юг', 'Север', 'Юг'],\n    'amount': [120, 200, 45, 110, 80]\n})\nprint(df.groupby('region')['amount'].sum()['Юг'])",
    "answers": [
      {
        "text": "325",
        "isCorrect": true
      },
      {
        "text": "230",
        "isCorrect": false
      },
      {
        "text": "200",
        "isCorrect": false
      },
      {
        "text": "108.33",
        "isCorrect": false
      },
      {
        "text": "555",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 188,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'region': ['Север', 'Юг', 'Юг', 'Север', 'Юг'],\n    'amount': [120, 200, 45, 110, 80]\n})\ndf['region_total'] = df.groupby('region')['amount'].transform('sum')\nprint(len(df), df['region_total'].iloc[0])",
    "answers": [
      {
        "text": "5 230",
        "isCorrect": true
      },
      {
        "text": "2 230",
        "isCorrect": false
      },
      {
        "text": "5 120",
        "isCorrect": false
      },
      {
        "text": "2 325",
        "isCorrect": false
      },
      {
        "text": "5 555",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 189,
    "question": "Сколько строк выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'region': ['Север', 'Юг', 'Юг', 'Север', 'Юг'],\n    'amount': [120, 200, 45, 110, 80]\n})\nprint(len(df.groupby('region').filter(lambda x: x['amount'].sum() > 250)))",
    "answers": [
      {
        "text": "3",
        "isCorrect": true
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "5",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 190,
    "question": "С какого значения нужно начинать ось столбчатой диаграммы, чтобы не преувеличивать различия?",
    "answers": [
      {
        "text": "С нуля",
        "isCorrect": true
      },
      {
        "text": "С минимального значения",
        "isCorrect": false
      },
      {
        "text": "Со среднего значения",
        "isCorrect": false
      },
      {
        "text": "С медианы",
        "isCorrect": false
      },
      {
        "text": "С единицы",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 191,
    "question": "Какую пару цветов не стоит использовать как единственное различие на графике из-за дальтонизма?",
    "answers": [
      {
        "text": "Красный и зелёный",
        "isCorrect": true
      },
      {
        "text": "Синий и оранжевый",
        "isCorrect": false
      },
      {
        "text": "Чёрный и белый",
        "isCorrect": false
      },
      {
        "text": "Синий и жёлтый",
        "isCorrect": false
      },
      {
        "text": "Серый и синий",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 192,
    "question": "Какой параметр задают, когда точки на графике сливаются в пятно?",
    "answers": [
      {
        "text": "alpha",
        "isCorrect": true
      },
      {
        "text": "bins",
        "isCorrect": false
      },
      {
        "text": "dpi",
        "isCorrect": false
      },
      {
        "text": "figsize",
        "isCorrect": false
      },
      {
        "text": "fmt",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 193,
    "question": "Какой график подходит для распределения одной числовой величины?",
    "answers": [
      {
        "text": "Гистограмма",
        "isCorrect": true
      },
      {
        "text": "Диаграмма рассеяния",
        "isCorrect": false
      },
      {
        "text": "Тепловая карта",
        "isCorrect": false
      },
      {
        "text": "Линейный график",
        "isCorrect": false
      },
      {
        "text": "Столбцы-счётчики",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 194,
    "question": "Какой график показывает связь двух числовых признаков?",
    "answers": [
      {
        "text": "Диаграмма рассеяния",
        "isCorrect": true
      },
      {
        "text": "Гистограмма",
        "isCorrect": false
      },
      {
        "text": "Countplot",
        "isCorrect": false
      },
      {
        "text": "Ящик с усами",
        "isCorrect": false
      },
      {
        "text": "Круговая диаграмма",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 195,
    "question": "Какую диаграмму лучше не использовать, потому что глаз плохо сравнивает углы и площади?",
    "answers": [
      {
        "text": "Круговую",
        "isCorrect": true
      },
      {
        "text": "Столбчатую",
        "isCorrect": false
      },
      {
        "text": "Линейную",
        "isCorrect": false
      },
      {
        "text": "Гистограмму",
        "isCorrect": false
      },
      {
        "text": "Тепловую карту",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 196,
    "question": "Как в Matplotlib называется весь рисунок (холст)?",
    "answers": [
      {
        "text": "Figure",
        "isCorrect": true
      },
      {
        "text": "Axes",
        "isCorrect": false
      },
      {
        "text": "PairGrid",
        "isCorrect": false
      },
      {
        "text": "Subplot",
        "isCorrect": false
      },
      {
        "text": "Canvas",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 197,
    "question": "Как в Matplotlib называется одна область с осями, на которой рисуется график?",
    "answers": [
      {
        "text": "Axes",
        "isCorrect": true
      },
      {
        "text": "Figure",
        "isCorrect": false
      },
      {
        "text": "Legend",
        "isCorrect": false
      },
      {
        "text": "PairGrid",
        "isCorrect": false
      },
      {
        "text": "Grid",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 198,
    "question": "Какая команда объектного стиля создаёт рисунок и оси?",
    "answers": [
      {
        "text": "fig, ax = plt.subplots()",
        "isCorrect": true
      },
      {
        "text": "fig, ax = plt.plot()",
        "isCorrect": false
      },
      {
        "text": "fig, ax = plt.figure()",
        "isCorrect": false
      },
      {
        "text": "fig, ax = plt.show()",
        "isCorrect": false
      },
      {
        "text": "fig, ax = sns.set_theme()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 199,
    "question": "Какой параметр hist() задаёт число интервалов?",
    "answers": [
      {
        "text": "bins",
        "isCorrect": true
      },
      {
        "text": "alpha",
        "isCorrect": false
      },
      {
        "text": "size",
        "isCorrect": false
      },
      {
        "text": "edgecolor",
        "isCorrect": false
      },
      {
        "text": "cmap",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 200,
    "question": "Какой метод рисует горизонтальные столбцы для длинных подписей?",
    "answers": [
      {
        "text": "ax.barh()",
        "isCorrect": true
      },
      {
        "text": "ax.bar()",
        "isCorrect": false
      },
      {
        "text": "ax.hist()",
        "isCorrect": false
      },
      {
        "text": "ax.plot()",
        "isCorrect": false
      },
      {
        "text": "ax.scatter()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 201,
    "question": "Какой метод не даёт подписям нескольких графиков налезать друг на друга?",
    "answers": [
      {
        "text": "fig.tight_layout()",
        "isCorrect": true
      },
      {
        "text": "fig.savefig()",
        "isCorrect": false
      },
      {
        "text": "ax.grid()",
        "isCorrect": false
      },
      {
        "text": "ax.legend()",
        "isCorrect": false
      },
      {
        "text": "plt.style.use()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 202,
    "question": "Какая команда сохраняет рисунок в файл?",
    "answers": [
      {
        "text": "fig.savefig()",
        "isCorrect": true
      },
      {
        "text": "fig.tight_layout()",
        "isCorrect": false
      },
      {
        "text": "plt.show()",
        "isCorrect": false
      },
      {
        "text": "ax.set()",
        "isCorrect": false
      },
      {
        "text": "fig.export()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 203,
    "question": "Какая расходящаяся палитра подходит для значений вокруг нуля, таких как корреляции?",
    "answers": [
      {
        "text": "coolwarm",
        "isCorrect": true
      },
      {
        "text": "viridis",
        "isCorrect": false
      },
      {
        "text": "ggplot",
        "isCorrect": false
      },
      {
        "text": "steelblue",
        "isCorrect": false
      },
      {
        "text": "whitegrid",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 204,
    "question": "Какой параметр нужен в df.corr(), если в таблице есть нечисловые столбцы?",
    "answers": [
      {
        "text": "numeric_only=True",
        "isCorrect": true
      },
      {
        "text": "method='spearman'",
        "isCorrect": false
      },
      {
        "text": "observed=True",
        "isCorrect": false
      },
      {
        "text": "annot=True",
        "isCorrect": false
      },
      {
        "text": "dropna=True",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 205,
    "question": "Какой коэффициент корреляции df.corr() считает по умолчанию?",
    "answers": [
      {
        "text": "Пирсона",
        "isCorrect": true
      },
      {
        "text": "Спирмена",
        "isCorrect": false
      },
      {
        "text": "Кендалла",
        "isCorrect": false
      },
      {
        "text": "Джини",
        "isCorrect": false
      },
      {
        "text": "Хи-квадрат",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 206,
    "question": "Какая функция Seaborn показывает, сколько наблюдений в каждой категории?",
    "answers": [
      {
        "text": "sns.countplot()",
        "isCorrect": true
      },
      {
        "text": "sns.heatmap()",
        "isCorrect": false
      },
      {
        "text": "sns.pairplot()",
        "isCorrect": false
      },
      {
        "text": "sns.boxplot()",
        "isCorrect": false
      },
      {
        "text": "sns.lineplot()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 207,
    "question": "Что означает линия внутри ящика на boxplot?",
    "answers": [
      {
        "text": "Медиану",
        "isCorrect": true
      },
      {
        "text": "Среднее",
        "isCorrect": false
      },
      {
        "text": "Первый квартиль",
        "isCorrect": false
      },
      {
        "text": "Третий квартиль",
        "isCorrect": false
      },
      {
        "text": "Максимум",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 208,
    "question": "Что делает параметр annot=True в sns.heatmap()?",
    "answers": [
      {
        "text": "Пишет числа в ячейках",
        "isCorrect": true
      },
      {
        "text": "Фиксирует шкалу цветов",
        "isCorrect": false
      },
      {
        "text": "Задаёт два знака после запятой",
        "isCorrect": false
      },
      {
        "text": "Выбирает расходящуюся палитру",
        "isCorrect": false
      },
      {
        "text": "Добавляет итоговую строку",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 209,
    "question": "Какой объект возвращает sns.pairplot()?",
    "answers": [
      {
        "text": "PairGrid",
        "isCorrect": true
      },
      {
        "text": "Axes",
        "isCorrect": false
      },
      {
        "text": "Figure",
        "isCorrect": false
      },
      {
        "text": "DataFrame",
        "isCorrect": false
      },
      {
        "text": "Series",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 210,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({'a': [1, 2, 3, 4], 'b': [8, 6, 4, 2]})\nprint(df.corr().loc['a', 'b'])",
    "answers": [
      {
        "text": "-1.0",
        "isCorrect": true
      },
      {
        "text": "1.0",
        "isCorrect": false
      },
      {
        "text": "0.0",
        "isCorrect": false
      },
      {
        "text": "-0.5",
        "isCorrect": false
      },
      {
        "text": "0.5",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 211,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({'a': [1, 2, 3, 4], 'b': [1, 4, 9, 100]})\nprint(df.corr(method='spearman').loc['a', 'b'])",
    "answers": [
      {
        "text": "1.0",
        "isCorrect": true
      },
      {
        "text": "-1.0",
        "isCorrect": false
      },
      {
        "text": "0.0",
        "isCorrect": false
      },
      {
        "text": "0.5",
        "isCorrect": false
      },
      {
        "text": "0.8",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 212,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\nday = pd.Series(['Sat', 'Sun', 'Sat', 'Thur', 'Sat', 'Sun'])\nprint(day.value_counts()['Sun'])",
    "answers": [
      {
        "text": "2",
        "isCorrect": true
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "6",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 213,
    "question": "Как расшифровывается CRISP-DM?",
    "answers": [
      {
        "text": "Cross-Industry Standard Process for Data Mining",
        "isCorrect": true
      },
      {
        "text": "Cross-Industry Statistical Platform for Data Mining",
        "isCorrect": false
      },
      {
        "text": "Common Research Industry Standard for Data Modeling",
        "isCorrect": false
      },
      {
        "text": "Cross-Institutional Standard Program for Data Management",
        "isCorrect": false
      },
      {
        "text": "Combined Research Inquiry System for Data Mining",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 214,
    "question": "Сколько этапов в методологии CRISP-DM?",
    "answers": [
      {
        "text": "6",
        "isCorrect": true
      },
      {
        "text": "5",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "7",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 215,
    "question": "На каком этапе CRISP-DM проводится EDA?",
    "answers": [
      {
        "text": "Data Understanding",
        "isCorrect": true
      },
      {
        "text": "Business Understanding",
        "isCorrect": false
      },
      {
        "text": "Modeling",
        "isCorrect": false
      },
      {
        "text": "Evaluation",
        "isCorrect": false
      },
      {
        "text": "Deployment",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 216,
    "question": "С какого этапа начинается CRISP-DM?",
    "answers": [
      {
        "text": "Business Understanding",
        "isCorrect": true
      },
      {
        "text": "Data Understanding",
        "isCorrect": false
      },
      {
        "text": "Data Preparation",
        "isCorrect": false
      },
      {
        "text": "Selection",
        "isCorrect": false
      },
      {
        "text": "Modeling",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 217,
    "question": "Каким этапом заканчивается цикл CRISP-DM?",
    "answers": [
      {
        "text": "Deployment",
        "isCorrect": true
      },
      {
        "text": "Evaluation",
        "isCorrect": false
      },
      {
        "text": "Modeling",
        "isCorrect": false
      },
      {
        "text": "Interpretation",
        "isCorrect": false
      },
      {
        "text": "Data Preparation",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 218,
    "question": "Какую долю времени проекта обычно занимают этапы Data Understanding и Data Preparation в CRISP-DM?",
    "answers": [
      {
        "text": "60–80%",
        "isCorrect": true
      },
      {
        "text": "10–20%",
        "isCorrect": false
      },
      {
        "text": "30–40%",
        "isCorrect": false
      },
      {
        "text": "85–95%",
        "isCorrect": false
      },
      {
        "text": "Около 50%",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 219,
    "question": "Сколько шагов в схеме KDD?",
    "answers": [
      {
        "text": "5",
        "isCorrect": true
      },
      {
        "text": "6",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "7",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 220,
    "question": "Какой шаг KDD соответствует этапу Modeling в CRISP-DM?",
    "answers": [
      {
        "text": "Data Mining",
        "isCorrect": true
      },
      {
        "text": "Selection",
        "isCorrect": false
      },
      {
        "text": "Preprocessing",
        "isCorrect": false
      },
      {
        "text": "Transformation",
        "isCorrect": false
      },
      {
        "text": "Interpretation",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 221,
    "question": "Какой шаг KDD соответствует этапу Data Understanding в CRISP-DM?",
    "answers": [
      {
        "text": "Selection",
        "isCorrect": true
      },
      {
        "text": "Data Mining",
        "isCorrect": false
      },
      {
        "text": "Transformation",
        "isCorrect": false
      },
      {
        "text": "Interpretation",
        "isCorrect": false
      },
      {
        "text": "Preprocessing",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 222,
    "question": "Каких этапов CRISP-DM нет в KDD?",
    "answers": [
      {
        "text": "Business Understanding и Deployment",
        "isCorrect": true
      },
      {
        "text": "Data Understanding и Modeling",
        "isCorrect": false
      },
      {
        "text": "Data Preparation и Evaluation",
        "isCorrect": false
      },
      {
        "text": "Modeling и Data Understanding",
        "isCorrect": false
      },
      {
        "text": "Data Preparation и Deployment",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 223,
    "question": "Кто предложил подход разведочного анализа данных (EDA)?",
    "answers": [
      {
        "text": "Джон Тьюки",
        "isCorrect": true
      },
      {
        "text": "Усама Файяд",
        "isCorrect": false
      },
      {
        "text": "Вес Маккинни",
        "isCorrect": false
      },
      {
        "text": "Пит Чепмен",
        "isCorrect": false
      },
      {
        "text": "Падрайк Смит",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 224,
    "question": "Какие статистики выводит df.describe() для числовых столбцов?",
    "answers": [
      {
        "text": "count, mean, std, min, 25%, 50%, 75%, max",
        "isCorrect": true
      },
      {
        "text": "count, unique, top, freq, first, last",
        "isCorrect": false
      },
      {
        "text": "sum, mean, median, mode, var, range",
        "isCorrect": false
      },
      {
        "text": "shape, dtypes, columns, index, size",
        "isCorrect": false
      },
      {
        "text": "min, max, IQR, Q1, Q3, корреляцию",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 225,
    "question": "Какой параметр describe() выводит статистику по текстовым признакам?",
    "answers": [
      {
        "text": "include=\"object\"",
        "isCorrect": true
      },
      {
        "text": "numeric_only=True",
        "isCorrect": false
      },
      {
        "text": "method=\"spearman\"",
        "isCorrect": false
      },
      {
        "text": "exclude=\"number\"",
        "isCorrect": false
      },
      {
        "text": "annot=True",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 226,
    "question": "Что может означать, если mean в выводе describe() заметно больше 50%?",
    "answers": [
      {
        "text": "Распределение скошено вправо или есть выбросы",
        "isCorrect": true
      },
      {
        "text": "В столбце есть пропущенные значения",
        "isCorrect": false
      },
      {
        "text": "Признак почти константа и малоинформативен",
        "isCorrect": false
      },
      {
        "text": "Распределение симметричное без выбросов",
        "isCorrect": false
      },
      {
        "text": "Столбец содержит только текстовые значения",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 227,
    "question": "Что может означать, если count в describe() меньше числа строк?",
    "answers": [
      {
        "text": "Есть пропуски",
        "isCorrect": true
      },
      {
        "text": "Есть выбросы",
        "isCorrect": false
      },
      {
        "text": "Есть дубликаты",
        "isCorrect": false
      },
      {
        "text": "Признак текстовый",
        "isCorrect": false
      },
      {
        "text": "Признак константа",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 228,
    "question": "Какое значение std в describe() говорит, что признак почти константа?",
    "answers": [
      {
        "text": "Близкое к 0",
        "isCorrect": true
      },
      {
        "text": "Близкое к 1",
        "isCorrect": false
      },
      {
        "text": "Близкое к −1",
        "isCorrect": false
      },
      {
        "text": "Равное среднему",
        "isCorrect": false
      },
      {
        "text": "Равное медиане",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 229,
    "question": "Какой метод корреляции советуют при нелинейной связи или выбросах?",
    "answers": [
      {
        "text": "method=\"spearman\"",
        "isCorrect": true
      },
      {
        "text": "method=\"pearson\"",
        "isCorrect": false
      },
      {
        "text": "method=\"iqr\"",
        "isCorrect": false
      },
      {
        "text": "method=\"linear\"",
        "isCorrect": false
      },
      {
        "text": "method=\"clip\"",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 230,
    "question": "Как вычисляется межквартильный размах IQR?",
    "answers": [
      {
        "text": "Q3 − Q1",
        "isCorrect": true
      },
      {
        "text": "Q1 − Q3",
        "isCorrect": false
      },
      {
        "text": "max − min",
        "isCorrect": false
      },
      {
        "text": "Q3 + Q1",
        "isCorrect": false
      },
      {
        "text": "mean − median",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 231,
    "question": "По какой формуле вычисляется верхняя граница нормальных значений?",
    "answers": [
      {
        "text": "Q3 + 1,5 · IQR",
        "isCorrect": true
      },
      {
        "text": "Q1 + 1,5 · IQR",
        "isCorrect": false
      },
      {
        "text": "Q3 − 1,5 · IQR",
        "isCorrect": false
      },
      {
        "text": "Q3 + 3 · IQR",
        "isCorrect": false
      },
      {
        "text": "Q1 − 1,5 · IQR",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 232,
    "question": "Какой метод Pandas ограничивает значения по перцентилям?",
    "answers": [
      {
        "text": "clip()",
        "isCorrect": true
      },
      {
        "text": "quantile()",
        "isCorrect": false
      },
      {
        "text": "describe()",
        "isCorrect": false
      },
      {
        "text": "dropna()",
        "isCorrect": false
      },
      {
        "text": "corr()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 233,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\ns = pd.Series([10, 12, 13, 14, 15, 16, 50])\nq1, q3 = s.quantile([0.25, 0.75])\niqr = q3 - q1\nprint(((s < q1 - 1.5 * iqr) | (s > q3 + 1.5 * iqr)).sum())",
    "answers": [
      {
        "text": "1",
        "isCorrect": true
      },
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "7",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 234,
    "question": "Что выведет следующий код?\nimport pandas as pd\ns = pd.Series([2, 4, 6, 8, 100])\nq1, q3 = s.quantile([0.25, 0.75])\nprint(q3 + 1.5 * (q3 - q1))",
    "answers": [
      {
        "text": "14.0",
        "isCorrect": true
      },
      {
        "text": "12.0",
        "isCorrect": false
      },
      {
        "text": "8.0",
        "isCorrect": false
      },
      {
        "text": "106.0",
        "isCorrect": false
      },
      {
        "text": "2.0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 235,
    "question": "Что выведет следующий код?\nimport pandas as pd\ns = pd.Series([1, 5, 10, 50])\nprint(s.clip(2, 20).tolist())",
    "answers": [
      {
        "text": "[2, 5, 10, 20]",
        "isCorrect": true
      },
      {
        "text": "[5, 10]",
        "isCorrect": false
      },
      {
        "text": "[1, 5, 10, 50]",
        "isCorrect": false
      },
      {
        "text": "[2, 5, 10, 50]",
        "isCorrect": false
      },
      {
        "text": "[1, 5, 10, 20]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 236,
    "question": "Как называют список товаров одного чека в анализе покупательской корзины?",
    "answers": [
      {
        "text": "Транзакция",
        "isCorrect": true
      },
      {
        "text": "Поддержка",
        "isCorrect": false
      },
      {
        "text": "Лифт",
        "isCorrect": false
      },
      {
        "text": "Кандидат",
        "isCorrect": false
      },
      {
        "text": "Поднабор",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 237,
    "question": "Что показывает поддержка набора товаров?",
    "answers": [
      {
        "text": "Долю чеков, в которых встречается набор",
        "isCorrect": true
      },
      {
        "text": "Вероятность следствия при условии",
        "isCorrect": false
      },
      {
        "text": "Связь относительно базовой частоты",
        "isCorrect": false
      },
      {
        "text": "Число товаров в одном чеке",
        "isCorrect": false
      },
      {
        "text": "Порядок покупки товаров в чеке",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 238,
    "question": "Что показывает достоверность ассоциативного правила?",
    "answers": [
      {
        "text": "Вероятность следствия при условии",
        "isCorrect": true
      },
      {
        "text": "Частота набора во всех транзакциях",
        "isCorrect": false
      },
      {
        "text": "Связь относительно базовой частоты",
        "isCorrect": false
      },
      {
        "text": "Отсечение кандидатов по поднаборам",
        "isCorrect": false
      },
      {
        "text": "Число чеков с редкими товарами",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 239,
    "question": "Что показывает лифт ассоциативного правила?",
    "answers": [
      {
        "text": "Связь относительно базовой частоты",
        "isCorrect": true
      },
      {
        "text": "Частота набора во всех транзакциях",
        "isCorrect": false
      },
      {
        "text": "Вероятность следствия при условии",
        "isCorrect": false
      },
      {
        "text": "Доля чеков с одним товаром",
        "isCorrect": false
      },
      {
        "text": "Отсечение редких поднаборов",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 240,
    "question": "Какой алгоритм поиска частых наборов отсекает кандидатов по частым поднаборам?",
    "answers": [
      {
        "text": "Apriori",
        "isCorrect": true
      },
      {
        "text": "TransactionEncoder",
        "isCorrect": false
      },
      {
        "text": "k-means",
        "isCorrect": false
      },
      {
        "text": "IQR",
        "isCorrect": false
      },
      {
        "text": "CRISP-DM",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 241,
    "question": "Чему равна поддержка пары, если хлеб и молоко есть в 3 из 5 чеков?",
    "answers": [
      {
        "text": "60%",
        "isCorrect": true
      },
      {
        "text": "30%",
        "isCorrect": false
      },
      {
        "text": "50%",
        "isCorrect": false
      },
      {
        "text": "75%",
        "isCorrect": false
      },
      {
        "text": "35%",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 242,
    "question": "В каком порядке Apriori проверяет наборы?",
    "answers": [
      {
        "text": "Отдельные товары, затем пары, потом более крупные наборы",
        "isCorrect": true
      },
      {
        "text": "Крупные наборы, затем пары, потом отдельные товары",
        "isCorrect": false
      },
      {
        "text": "Сразу все возможные наборы товаров",
        "isCorrect": false
      },
      {
        "text": "Только пары товаров без отдельных товаров",
        "isCorrect": false
      },
      {
        "text": "Случайные наборы в произвольном порядке",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 243,
    "question": "Какая библиотека Python содержит готовую реализацию Apriori и TransactionEncoder?",
    "answers": [
      {
        "text": "mlxtend",
        "isCorrect": true
      },
      {
        "text": "NumPy",
        "isCorrect": false
      },
      {
        "text": "Matplotlib",
        "isCorrect": false
      },
      {
        "text": "Seaborn",
        "isCorrect": false
      },
      {
        "text": "openpyxl",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 244,
    "question": "Какой командой устанавливают mlxtend перед первым запуском?",
    "answers": [
      {
        "text": "pip install mlxtend",
        "isCorrect": true
      },
      {
        "text": "import mlxtend",
        "isCorrect": false
      },
      {
        "text": "pip load mlxtend",
        "isCorrect": false
      },
      {
        "text": "install mlxtend",
        "isCorrect": false
      },
      {
        "text": "pip get mlxtend",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 245,
    "question": "Какая ошибка возникает, если библиотека не установлена в текущей среде?",
    "answers": [
      {
        "text": "ModuleNotFoundError",
        "isCorrect": true
      },
      {
        "text": "FileNotFoundError",
        "isCorrect": false
      },
      {
        "text": "AttributeError",
        "isCorrect": false
      },
      {
        "text": "ImportWarning",
        "isCorrect": false
      },
      {
        "text": "NameError",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 246,
    "question": "Что указывает лифт больше 1?",
    "answers": [
      {
        "text": "Совместная встречаемость чаще случайно ожидаемой",
        "isCorrect": true
      },
      {
        "text": "Отсутствие заметной связи между товарами",
        "isCorrect": false
      },
      {
        "text": "Более редкое совместное появление товаров",
        "isCorrect": false
      },
      {
        "text": "Причину покупки товара-следствия",
        "isCorrect": false
      },
      {
        "text": "Поддержку набора выше 50%",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 247,
    "question": "Что указывает лифт около 1?",
    "answers": [
      {
        "text": "Отсутствие заметной связи",
        "isCorrect": true
      },
      {
        "text": "Сильную положительную связь",
        "isCorrect": false
      },
      {
        "text": "Более редкое совместное появление",
        "isCorrect": false
      },
      {
        "text": "Причинную связь между товарами",
        "isCorrect": false
      },
      {
        "text": "Ошибку в исходных данных",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 248,
    "question": "Как вычисляется достоверность правила «хлеб → молоко»?",
    "answers": [
      {
        "text": "Доля чеков с молоком среди чеков с хлебом",
        "isCorrect": true
      },
      {
        "text": "Доля чеков с хлебом и молоком среди всех чеков",
        "isCorrect": false
      },
      {
        "text": "Доля чеков с хлебом среди чеков с молоком",
        "isCorrect": false
      },
      {
        "text": "Отношение частоты хлеба к частоте молока",
        "isCorrect": false
      },
      {
        "text": "Доля чеков без хлеба среди чеков с молоком",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 249,
    "question": "Какое свойство поднаборов использует Apriori?",
    "answers": [
      {
        "text": "Каждый поднабор частого набора тоже частый",
        "isCorrect": true
      },
      {
        "text": "Каждый поднабор редкого набора тоже редкий",
        "isCorrect": false
      },
      {
        "text": "Частый набор не имеет частых поднаборов",
        "isCorrect": false
      },
      {
        "text": "Поднаборы не влияют на частоту набора",
        "isCorrect": false
      },
      {
        "text": "Каждый частый набор состоит из двух товаров",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 250,
    "question": "Какой параметр функции apriori() задаёт, что считать частым набором?",
    "answers": [
      {
        "text": "min_support",
        "isCorrect": true
      },
      {
        "text": "use_colnames",
        "isCorrect": false
      },
      {
        "text": "min_lift",
        "isCorrect": false
      },
      {
        "text": "columns_",
        "isCorrect": false
      },
      {
        "text": "threshold",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 251,
    "question": "Что делает TransactionEncoder с чеками?",
    "answers": [
      {
        "text": "Превращает их в таблицу True/False",
        "isCorrect": true
      },
      {
        "text": "Считает поддержку каждого набора",
        "isCorrect": false
      },
      {
        "text": "Удаляет редкие товары из чеков",
        "isCorrect": false
      },
      {
        "text": "Приводит названия к одному регистру",
        "isCorrect": false
      },
      {
        "text": "Строит правила «если – то»",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 252,
    "question": "Зачем в apriori() указывают use_colnames=True?",
    "answers": [
      {
        "text": "Чтобы видеть названия товаров вместо номеров столбцов",
        "isCorrect": true
      },
      {
        "text": "Чтобы отбросить наборы с поддержкой ниже порога",
        "isCorrect": false
      },
      {
        "text": "Чтобы рассчитать достоверность и лифт правил",
        "isCorrect": false
      },
      {
        "text": "Чтобы привести названия к нижнему регистру",
        "isCorrect": false
      },
      {
        "text": "Чтобы превратить чеки в таблицу True/False",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 253,
    "question": "Какой столбец результата apriori() содержит набор товаров?",
    "answers": [
      {
        "text": "itemsets",
        "isCorrect": true
      },
      {
        "text": "support",
        "isCorrect": false
      },
      {
        "text": "columns_",
        "isCorrect": false
      },
      {
        "text": "baskets",
        "isCorrect": false
      },
      {
        "text": "items",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 254,
    "question": "Что произойдёт с числом найденных наборов при повышении порога min_support?",
    "answers": [
      {
        "text": "Станет меньше",
        "isCorrect": true
      },
      {
        "text": "Станет больше",
        "isCorrect": false
      },
      {
        "text": "Не изменится",
        "isCorrect": false
      },
      {
        "text": "Удвоится",
        "isCorrect": false
      },
      {
        "text": "Станет равным нулю",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 255,
    "question": "Что обнаруживает ассоциативный анализ?",
    "answers": [
      {
        "text": "Совместную встречаемость товаров",
        "isCorrect": true
      },
      {
        "text": "Причину покупки каждого товара",
        "isCorrect": false
      },
      {
        "text": "Цену каждого товара в чеке",
        "isCorrect": false
      },
      {
        "text": "Порядок выкладки товаров на полке",
        "isCorrect": false
      },
      {
        "text": "Ошибки в написании названий товаров",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 256,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\nfrom mlxtend.frequent_patterns import apriori\ndf = pd.DataFrame({\n    \"Хлеб\": [True, True, True, False],\n    \"Молоко\": [True, False, True, True],\n    \"Сыр\": [False, True, False, True]\n})\nprint(len(apriori(df, min_support=0.5)))",
    "answers": [
      {
        "text": "4",
        "isCorrect": true
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "6",
        "isCorrect": false
      },
      {
        "text": "7",
        "isCorrect": false
      },
      {
        "text": "2",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 257,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\nfrom mlxtend.frequent_patterns import apriori\ndf = pd.DataFrame({\n    \"Хлеб\": [True, True, True, False],\n    \"Молоко\": [True, False, True, True],\n    \"Сыр\": [False, True, False, True]\n})\nprint(len(apriori(df, min_support=0.6)))",
    "answers": [
      {
        "text": "2",
        "isCorrect": true
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 258,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    \"Хлеб\": [True, True, True, False, True],\n    \"Молоко\": [True, False, True, True, True]\n})\nprint((df[\"Хлеб\"] & df[\"Молоко\"]).mean())",
    "answers": [
      {
        "text": "0.6",
        "isCorrect": true
      },
      {
        "text": "0.8",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "0.75",
        "isCorrect": false
      },
      {
        "text": "0.5",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 259,
    "question": "Как функция pd.read_csv() читает даты по умолчанию?",
    "answers": [
      {
        "text": "Как обычный текст",
        "isCorrect": true
      },
      {
        "text": "Как тип datetime64",
        "isCorrect": false
      },
      {
        "text": "Как целые числа",
        "isCorrect": false
      },
      {
        "text": "Как тип category",
        "isCorrect": false
      },
      {
        "text": "Как вещественные числа",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 260,
    "question": "Какая функция переводит столбец с датами в тип datetime64?",
    "answers": [
      {
        "text": "pd.to_datetime()",
        "isCorrect": true
      },
      {
        "text": "pd.to_numeric()",
        "isCorrect": false
      },
      {
        "text": "pd.date_range()",
        "isCorrect": false
      },
      {
        "text": "pd.read_csv()",
        "isCorrect": false
      },
      {
        "text": "pd.to_date()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 261,
    "question": "В какой тип переводит столбец функция pd.to_datetime()?",
    "answers": [
      {
        "text": "datetime64",
        "isCorrect": true
      },
      {
        "text": "object",
        "isCorrect": false
      },
      {
        "text": "int64",
        "isCorrect": false
      },
      {
        "text": "category",
        "isCorrect": false
      },
      {
        "text": "float64",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 262,
    "question": "Какой параметр pd.to_datetime() задаёт формат записи даты, например «15.03.2026»?",
    "answers": [
      {
        "text": "format",
        "isCorrect": true
      },
      {
        "text": "sep",
        "isCorrect": false
      },
      {
        "text": "dtype",
        "isCorrect": false
      },
      {
        "text": "errors",
        "isCorrect": false
      },
      {
        "text": "index",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 263,
    "question": "Что означает %m в строке формата даты?",
    "answers": [
      {
        "text": "Месяц",
        "isCorrect": true
      },
      {
        "text": "Минуту",
        "isCorrect": false
      },
      {
        "text": "День",
        "isCorrect": false
      },
      {
        "text": "Год",
        "isCorrect": false
      },
      {
        "text": "Час",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 264,
    "question": "Что означает %Y в строке формата даты?",
    "answers": [
      {
        "text": "Год из четырёх цифр",
        "isCorrect": true
      },
      {
        "text": "Год из двух цифр",
        "isCorrect": false
      },
      {
        "text": "День недели",
        "isCorrect": false
      },
      {
        "text": "Номер месяца",
        "isCorrect": false
      },
      {
        "text": "День месяца",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 265,
    "question": "Как называется аксессор столбца datetime64 для получения частей даты?",
    "answers": [
      {
        "text": "dt",
        "isCorrect": true
      },
      {
        "text": "str",
        "isCorrect": false
      },
      {
        "text": "loc",
        "isCorrect": false
      },
      {
        "text": "cat",
        "isCorrect": false
      },
      {
        "text": "iloc",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 266,
    "question": "Какой атрибут аксессора dt возвращает номер месяца?",
    "answers": [
      {
        "text": "month",
        "isCorrect": true
      },
      {
        "text": "year",
        "isCorrect": false
      },
      {
        "text": "day_name",
        "isCorrect": false
      },
      {
        "text": "week",
        "isCorrect": false
      },
      {
        "text": "date",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 267,
    "question": "Какой метод аксессора dt возвращает название дня недели?",
    "answers": [
      {
        "text": "day_name()",
        "isCorrect": true
      },
      {
        "text": "weekday_name()",
        "isCorrect": false
      },
      {
        "text": "month_name()",
        "isCorrect": false
      },
      {
        "text": "year()",
        "isCorrect": false
      },
      {
        "text": "day()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 268,
    "question": "Какой метод делит строки на равные отрезки времени?",
    "answers": [
      {
        "text": "resample()",
        "isCorrect": true
      },
      {
        "text": "rolling()",
        "isCorrect": false
      },
      {
        "text": "groupby()",
        "isCorrect": false
      },
      {
        "text": "date_range()",
        "isCorrect": false
      },
      {
        "text": "set_index()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 269,
    "question": "Что нужно сделать с датой перед вызовом resample()?",
    "answers": [
      {
        "text": "Поставить её в индекс через set_index()",
        "isCorrect": true
      },
      {
        "text": "Перевести её в текст через astype(str)",
        "isCorrect": false
      },
      {
        "text": "Разбить её на год и месяц через dt",
        "isCorrect": false
      },
      {
        "text": "Отсортировать её через sort_values()",
        "isCorrect": false
      },
      {
        "text": "Удалить её через drop()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 270,
    "question": "Что означает код «ME» в resample()?",
    "answers": [
      {
        "text": "Конец месяца",
        "isCorrect": true
      },
      {
        "text": "Начало месяца",
        "isCorrect": false
      },
      {
        "text": "Неделя",
        "isCorrect": false
      },
      {
        "text": "День",
        "isCorrect": false
      },
      {
        "text": "Середина месяца",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 271,
    "question": "Какой код писали вместо «ME» в pandas до версии 2.2?",
    "answers": [
      {
        "text": "«M»",
        "isCorrect": true
      },
      {
        "text": "«W»",
        "isCorrect": false
      },
      {
        "text": "«D»",
        "isCorrect": false
      },
      {
        "text": "«MS»",
        "isCorrect": false
      },
      {
        "text": "«Y»",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 272,
    "question": "Какой код resample() группирует строки по неделям?",
    "answers": [
      {
        "text": "«W»",
        "isCorrect": true
      },
      {
        "text": "«D»",
        "isCorrect": false
      },
      {
        "text": "«ME»",
        "isCorrect": false
      },
      {
        "text": "«M»",
        "isCorrect": false
      },
      {
        "text": "«H»",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 273,
    "question": "Какой метод вычисляет скользящее среднее?",
    "answers": [
      {
        "text": "rolling()",
        "isCorrect": true
      },
      {
        "text": "resample()",
        "isCorrect": false
      },
      {
        "text": "groupby()",
        "isCorrect": false
      },
      {
        "text": "shift()",
        "isCorrect": false
      },
      {
        "text": "cumsum()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 274,
    "question": "Что делает скользящее среднее с окном 3 с каждым значением?",
    "answers": [
      {
        "text": "Заменяет его средним по трём последним наблюдениям",
        "isCorrect": true
      },
      {
        "text": "Заменяет его суммой трёх последних наблюдений",
        "isCorrect": false
      },
      {
        "text": "Заменяет его средним по всему ряду",
        "isCorrect": false
      },
      {
        "text": "Заменяет его медианой трёх соседних значений",
        "isCorrect": false
      },
      {
        "text": "Заменяет его максимумом трёх последних наблюдений",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 275,
    "question": "Почему первые два значения rolling(3).mean() равны NaN?",
    "answers": [
      {
        "text": "Для окна 3 ещё не хватает данных",
        "isCorrect": true
      },
      {
        "text": "В исходном ряду есть пропуски",
        "isCorrect": false
      },
      {
        "text": "Даты не стоят в индексе",
        "isCorrect": false
      },
      {
        "text": "Первые значения считаются выбросами",
        "isCorrect": false
      },
      {
        "text": "Окно начинается с конца ряда",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 276,
    "question": "Какая функция создаёт последовательность дат, например 7 дней с 1 марта 2026 года?",
    "answers": [
      {
        "text": "pd.date_range()",
        "isCorrect": true
      },
      {
        "text": "pd.to_datetime()",
        "isCorrect": false
      },
      {
        "text": "pd.Series()",
        "isCorrect": false
      },
      {
        "text": "resample()",
        "isCorrect": false
      },
      {
        "text": "rolling()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 277,
    "question": "Если в таблице продаж за один год есть столбец month с номером месяца, какая запись даёт те же суммы, что resample('ME').sum()?",
    "answers": [
      {
        "text": "groupby('month')['sales'].sum()",
        "isCorrect": true
      },
      {
        "text": "groupby('weekday')['sales'].sum()",
        "isCorrect": false
      },
      {
        "text": "groupby('year')['sales'].mean()",
        "isCorrect": false
      },
      {
        "text": "groupby('date')['sales'].count()",
        "isCorrect": false
      },
      {
        "text": "groupby('sales')['month'].sum()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 278,
    "question": "Что возвращает вычитание двух дат типа datetime64, например df['date'].max() - df['date'].min()?",
    "answers": [
      {
        "text": "Промежуток времени в днях",
        "isCorrect": true
      },
      {
        "text": "Номер месяца второй даты",
        "isCorrect": false
      },
      {
        "text": "Ошибку TypeError",
        "isCorrect": false
      },
      {
        "text": "Строку с более поздней датой",
        "isCorrect": false
      },
      {
        "text": "Число строк между датами",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 279,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({'date': ['2026-01-05', '2026-01-20', '2026-02-03', '2026-03-28']})\ndf['date'] = pd.to_datetime(df['date'])\nprint(df['date'].dt.month.tolist())",
    "answers": [
      {
        "text": "[1, 1, 2, 3]",
        "isCorrect": true
      },
      {
        "text": "[5, 20, 3, 28]",
        "isCorrect": false
      },
      {
        "text": "[0, 0, 1, 2]",
        "isCorrect": false
      },
      {
        "text": "[2026, 2026, 2026, 2026]",
        "isCorrect": false
      },
      {
        "text": "[1, 2, 3]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 280,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'date': pd.to_datetime(['2026-01-05', '2026-01-20', '2026-02-03', '2026-02-17', '2026-03-10']),\n    'sales': [120, 80, 150, 90, 200]\n})\nprint(df[df['date'] >= '2026-02-01']['sales'].sum())",
    "answers": [
      {
        "text": "440",
        "isCorrect": true
      },
      {
        "text": "640",
        "isCorrect": false
      },
      {
        "text": "350",
        "isCorrect": false
      },
      {
        "text": "200",
        "isCorrect": false
      },
      {
        "text": "290",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 281,
    "question": "Что выведет следующий код?\nimport pandas as pd\ns = pd.Series([10, 12, 8, 16])\nprint(s.rolling(3).mean().tolist())",
    "answers": [
      {
        "text": "[nan, nan, 10.0, 12.0]",
        "isCorrect": true
      },
      {
        "text": "[10.0, 12.0, nan, nan]",
        "isCorrect": false
      },
      {
        "text": "[nan, 10.0, 12.0, nan]",
        "isCorrect": false
      },
      {
        "text": "[10.0, 11.0, 10.0, 12.0]",
        "isCorrect": false
      },
      {
        "text": "[nan, nan, 30.0, 36.0]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 282,
    "question": "Какой метод вернёт 6 для столбца, где три города записаны шестью разными способами?",
    "answers": [
      {
        "text": "nunique()",
        "isCorrect": true
      },
      {
        "text": "value_counts()",
        "isCorrect": false
      },
      {
        "text": "count()",
        "isCorrect": false
      },
      {
        "text": "unique()",
        "isCorrect": false
      },
      {
        "text": "size()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 283,
    "question": "Почему Pandas считает « Алматы», «алматы» и «АЛМАТЫ » разными значениями?",
    "answers": [
      {
        "text": "Они отличаются регистром и пробелами",
        "isCorrect": true
      },
      {
        "text": "Они записаны на разных языках",
        "isCorrect": false
      },
      {
        "text": "Они имеют тип category",
        "isCorrect": false
      },
      {
        "text": "В столбце есть пропуски",
        "isCorrect": false
      },
      {
        "text": "Столбец не переведён в datetime64",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 284,
    "question": "Через какой аксессор вызывают методы строк для всего столбца?",
    "answers": [
      {
        "text": "str",
        "isCorrect": true
      },
      {
        "text": "dt",
        "isCorrect": false
      },
      {
        "text": "cat",
        "isCorrect": false
      },
      {
        "text": "loc",
        "isCorrect": false
      },
      {
        "text": "iloc",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 285,
    "question": "Какой метод убирает пробелы по краям строки?",
    "answers": [
      {
        "text": "str.strip()",
        "isCorrect": true
      },
      {
        "text": "str.lower()",
        "isCorrect": false
      },
      {
        "text": "str.title()",
        "isCorrect": false
      },
      {
        "text": "str.split()",
        "isCorrect": false
      },
      {
        "text": "str.replace()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 286,
    "question": "Что делает метод str.strip()?",
    "answers": [
      {
        "text": "Убирает пробелы в начале и в конце строки",
        "isCorrect": true
      },
      {
        "text": "Переводит все буквы строки в строчные",
        "isCorrect": false
      },
      {
        "text": "Делает первую букву строки заглавной",
        "isCorrect": false
      },
      {
        "text": "Делит строку по заданному разделителю",
        "isCorrect": false
      },
      {
        "text": "Заменяет один фрагмент строки другим",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 287,
    "question": "Какой метод переводит буквы в строчные?",
    "answers": [
      {
        "text": "str.lower()",
        "isCorrect": true
      },
      {
        "text": "str.upper()",
        "isCorrect": false
      },
      {
        "text": "str.title()",
        "isCorrect": false
      },
      {
        "text": "str.strip()",
        "isCorrect": false
      },
      {
        "text": "str.contains()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 288,
    "question": "Какой метод делает первую букву заглавной, например «алматы» → «Алматы»?",
    "answers": [
      {
        "text": "str.title()",
        "isCorrect": true
      },
      {
        "text": "str.lower()",
        "isCorrect": false
      },
      {
        "text": "str.upper()",
        "isCorrect": false
      },
      {
        "text": "str.strip()",
        "isCorrect": false
      },
      {
        "text": "str.capitalize_all()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 289,
    "question": "Какой метод возвращает True для строк, содержащих заданный фрагмент?",
    "answers": [
      {
        "text": "str.contains()",
        "isCorrect": true
      },
      {
        "text": "str.split()",
        "isCorrect": false
      },
      {
        "text": "str.replace()",
        "isCorrect": false
      },
      {
        "text": "str.strip()",
        "isCorrect": false
      },
      {
        "text": "str.find_all()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 290,
    "question": "Какой параметр передают в str.contains(), чтобы искать фрагмент '@gmail.com' как обычный текст, а не как регулярное выражение?",
    "answers": [
      {
        "text": "regex=False",
        "isCorrect": true
      },
      {
        "text": "case=False",
        "isCorrect": false
      },
      {
        "text": "na=False",
        "isCorrect": false
      },
      {
        "text": "text=True",
        "isCorrect": false
      },
      {
        "text": "exact=True",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 291,
    "question": "Какой метод делит строку по разделителю?",
    "answers": [
      {
        "text": "str.split()",
        "isCorrect": true
      },
      {
        "text": "str.strip()",
        "isCorrect": false
      },
      {
        "text": "str.contains()",
        "isCorrect": false
      },
      {
        "text": "str.replace()",
        "isCorrect": false
      },
      {
        "text": "str.join()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 292,
    "question": "Что берёт выражение .str[1] после str.split('@')?",
    "answers": [
      {
        "text": "Вторую часть, то есть домен почты",
        "isCorrect": true
      },
      {
        "text": "Первую часть, то есть имя пользователя",
        "isCorrect": false
      },
      {
        "text": "Символ @ из адреса",
        "isCorrect": false
      },
      {
        "text": "Последнюю букву адреса",
        "isCorrect": false
      },
      {
        "text": "Весь адрес целиком",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 293,
    "question": "Какой метод меняет один фрагмент строки на другой?",
    "answers": [
      {
        "text": "str.replace()",
        "isCorrect": true
      },
      {
        "text": "str.split()",
        "isCorrect": false
      },
      {
        "text": "str.contains()",
        "isCorrect": false
      },
      {
        "text": "str.title()",
        "isCorrect": false
      },
      {
        "text": "str.strip()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 294,
    "question": "Какая функция делит числовой столбец на интервалы?",
    "answers": [
      {
        "text": "pd.cut()",
        "isCorrect": true
      },
      {
        "text": "pd.split()",
        "isCorrect": false
      },
      {
        "text": "pd.to_numeric()",
        "isCorrect": false
      },
      {
        "text": "pd.groupby()",
        "isCorrect": false
      },
      {
        "text": "pd.range()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 295,
    "question": "Какой параметр pd.cut() задаёт границы интервалов?",
    "answers": [
      {
        "text": "bins",
        "isCorrect": true
      },
      {
        "text": "labels",
        "isCorrect": false
      },
      {
        "text": "sep",
        "isCorrect": false
      },
      {
        "text": "index",
        "isCorrect": false
      },
      {
        "text": "range",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 296,
    "question": "Какой параметр pd.cut() задаёт названия групп?",
    "answers": [
      {
        "text": "labels",
        "isCorrect": true
      },
      {
        "text": "bins",
        "isCorrect": false
      },
      {
        "text": "names",
        "isCorrect": false
      },
      {
        "text": "columns",
        "isCorrect": false
      },
      {
        "text": "title",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 297,
    "question": "Сколько границ нужно в pd.cut() для 4 групп?",
    "answers": [
      {
        "text": "5",
        "isCorrect": true
      },
      {
        "text": "4",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "6",
        "isCorrect": false
      },
      {
        "text": "8",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 298,
    "question": "Входит ли правая граница в интервал pd.cut() при параметрах по умолчанию?",
    "answers": [
      {
        "text": "Да, правая граница входит",
        "isCorrect": true
      },
      {
        "text": "Нет, правая граница не входит",
        "isCorrect": false
      },
      {
        "text": "Входит только левая граница",
        "isCorrect": false
      },
      {
        "text": "Не входит ни одна граница",
        "isCorrect": false
      },
      {
        "text": "Входит только для последней группы",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 299,
    "question": "В какую группу попал возраст 18 при bins=[0, 18, 30, 45, 100]?",
    "answers": [
      {
        "text": "«до 18»",
        "isCorrect": true
      },
      {
        "text": "«19-30»",
        "isCorrect": false
      },
      {
        "text": "«31-45»",
        "isCorrect": false
      },
      {
        "text": "«старше 45»",
        "isCorrect": false
      },
      {
        "text": "Ни в одну группу",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 300,
    "question": "Какой метод после value_counts() расставляет возрастные группы по порядку интервалов, а не по количеству?",
    "answers": [
      {
        "text": "sort_index()",
        "isCorrect": true
      },
      {
        "text": "sort_values()",
        "isCorrect": false
      },
      {
        "text": "value_counts()",
        "isCorrect": false
      },
      {
        "text": "nunique()",
        "isCorrect": false
      },
      {
        "text": "reset_index()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 301,
    "question": "Какой метод считает число людей в каждой возрастной группе?",
    "answers": [
      {
        "text": "value_counts()",
        "isCorrect": true
      },
      {
        "text": "nunique()",
        "isCorrect": false
      },
      {
        "text": "sort_index()",
        "isCorrect": false
      },
      {
        "text": "str.contains()",
        "isCorrect": false
      },
      {
        "text": "pd.cut()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 302,
    "question": "Что выведет следующий код?\nimport pandas as pd\ncity = pd.Series([\n    ' Алматы',\n    'алматы',\n    'АЛМАТЫ ',\n    'Астана',\n    'астана '\n])\nprint(\n    city.nunique(),\n    city.str.strip().str.lower().nunique()\n)",
    "answers": [
      {
        "text": "5 2",
        "isCorrect": true
      },
      {
        "text": "5 5",
        "isCorrect": false
      },
      {
        "text": "2 2",
        "isCorrect": false
      },
      {
        "text": "5 3",
        "isCorrect": false
      },
      {
        "text": "2 5",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 303,
    "question": "Что выведет следующий код?\nimport pandas as pd\nemail = pd.Series([\n    'dana@mail.ru',\n    'timur@gmail.com',\n    'erlan@mail.ru'\n])\nprint(email.str.split('@').str[1].tolist())",
    "answers": [
      {
        "text": "['mail.ru', 'gmail.com', 'mail.ru']",
        "isCorrect": true
      },
      {
        "text": "['dana', 'timur', 'erlan']",
        "isCorrect": false
      },
      {
        "text": "['@mail.ru', '@gmail.com', '@mail.ru']",
        "isCorrect": false
      },
      {
        "text": "['mail', 'gmail', 'mail']",
        "isCorrect": false
      },
      {
        "text": "['dana@', 'timur@', 'erlan@']",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 304,
    "question": "Какое число выведет следующий код?\nimport pandas as pd\nage = pd.Series([17, 18, 25, 30, 45, 52])\ngroup = pd.cut(\n    age,\n    bins=[0, 18, 30, 45, 100],\n    labels=['до 18', '19-30', '31-45', 'старше 45']\n)\nprint((group == '19-30').sum())",
    "answers": [
      {
        "text": "2",
        "isCorrect": true
      },
      {
        "text": "1",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 305,
    "question": "Какая функция NumPy считает коэффициент корреляции двух массивов?",
    "answers": [
      {
        "text": "np.corrcoef()",
        "isCorrect": true
      },
      {
        "text": "np.polyfit()",
        "isCorrect": false
      },
      {
        "text": "np.polyval()",
        "isCorrect": false
      },
      {
        "text": "np.mean()",
        "isCorrect": false
      },
      {
        "text": "np.dot()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 306,
    "question": "Что показывает коэффициент корреляции Пирсона r?",
    "answers": [
      {
        "text": "Насколько два показателя меняются вместе по прямой",
        "isCorrect": true
      },
      {
        "text": "Насколько один показатель в среднем больше другого",
        "isCorrect": false
      },
      {
        "text": "Сколько выбросов есть в двух числовых показателях",
        "isCorrect": false
      },
      {
        "text": "Какой из двух показателей является причиной другого",
        "isCorrect": false
      },
      {
        "text": "Насколько точки удалены от начала координат",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 307,
    "question": "В каких пределах лежит коэффициент корреляции?",
    "answers": [
      {
        "text": "От -1 до 1",
        "isCorrect": true
      },
      {
        "text": "От 0 до 1",
        "isCorrect": false
      },
      {
        "text": "От 0 до 100",
        "isCorrect": false
      },
      {
        "text": "От -100 до 100",
        "isCorrect": false
      },
      {
        "text": "От 1 до 10",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 308,
    "question": "Как расположены точки при r = -1?",
    "answers": [
      {
        "text": "На убывающей прямой",
        "isCorrect": true
      },
      {
        "text": "На возрастающей прямой",
        "isCorrect": false
      },
      {
        "text": "На горизонтальной прямой",
        "isCorrect": false
      },
      {
        "text": "Без линейной связи",
        "isCorrect": false
      },
      {
        "text": "На окружности",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 309,
    "question": "Что означает r около 0?",
    "answers": [
      {
        "text": "Линейной связи нет",
        "isCorrect": true
      },
      {
        "text": "Связь сильная и прямая",
        "isCorrect": false
      },
      {
        "text": "Связь сильная и обратная",
        "isCorrect": false
      },
      {
        "text": "Точки лежат на прямой",
        "isCorrect": false
      },
      {
        "text": "Один показатель вызывает другой",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 310,
    "question": "Таблицу какого размера возвращает np.corrcoef() для двух массивов?",
    "answers": [
      {
        "text": "2×2",
        "isCorrect": true
      },
      {
        "text": "1×1",
        "isCorrect": false
      },
      {
        "text": "1×2",
        "isCorrect": false
      },
      {
        "text": "3×3",
        "isCorrect": false
      },
      {
        "text": "2×1",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 311,
    "question": "В какой ячейке результата np.corrcoef(x, y) находится нужный коэффициент?",
    "answers": [
      {
        "text": "[0, 1]",
        "isCorrect": true
      },
      {
        "text": "[0, 0]",
        "isCorrect": false
      },
      {
        "text": "[1, 1]",
        "isCorrect": false
      },
      {
        "text": "[1, 2]",
        "isCorrect": false
      },
      {
        "text": "[2, 2]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 312,
    "question": "Что стоит на диагонали результата np.corrcoef()?",
    "answers": [
      {
        "text": "Единицы",
        "isCorrect": true
      },
      {
        "text": "Нули",
        "isCorrect": false
      },
      {
        "text": "Средние значения",
        "isCorrect": false
      },
      {
        "text": "Коэффициенты a и b",
        "isCorrect": false
      },
      {
        "text": "Значения -1",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 313,
    "question": "Какой считается связь, если модуль коэффициента корреляции r больше 0,7?",
    "answers": [
      {
        "text": "Сильная",
        "isCorrect": true
      },
      {
        "text": "Средняя",
        "isCorrect": false
      },
      {
        "text": "Слабая",
        "isCorrect": false
      },
      {
        "text": "Отсутствующая",
        "isCorrect": false
      },
      {
        "text": "Обратная",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 314,
    "question": "Какой считается связь, если модуль коэффициента корреляции r от 0,3 до 0,7?",
    "answers": [
      {
        "text": "Средняя",
        "isCorrect": true
      },
      {
        "text": "Сильная",
        "isCorrect": false
      },
      {
        "text": "Слабая",
        "isCorrect": false
      },
      {
        "text": "Полная",
        "isCorrect": false
      },
      {
        "text": "Нулевая",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 315,
    "question": "Продажи мороженого и число купающихся растут в одни и те же месяцы. Какой показатель влияет на оба?",
    "answers": [
      {
        "text": "Температура воздуха",
        "isCorrect": true
      },
      {
        "text": "Цена мороженого",
        "isCorrect": false
      },
      {
        "text": "Число пляжей",
        "isCorrect": false
      },
      {
        "text": "Длина дня",
        "isCorrect": false
      },
      {
        "text": "Количество магазинов",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 316,
    "question": "Какая функция Matplotlib строит диаграмму рассеяния?",
    "answers": [
      {
        "text": "plt.scatter()",
        "isCorrect": true
      },
      {
        "text": "plt.plot()",
        "isCorrect": false
      },
      {
        "text": "plt.bar()",
        "isCorrect": false
      },
      {
        "text": "plt.hist()",
        "isCorrect": false
      },
      {
        "text": "plt.legend()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 317,
    "question": "Каким уравнением описывается прямая линия тренда, построенная через np.polyfit(x, y, 1)?",
    "answers": [
      {
        "text": "y = a·x + b",
        "isCorrect": true
      },
      {
        "text": "y = a·x² + b",
        "isCorrect": false
      },
      {
        "text": "y = a / x + b",
        "isCorrect": false
      },
      {
        "text": "y = a·b·x",
        "isCorrect": false
      },
      {
        "text": "y = x + a·b",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 318,
    "question": "Какая функция подбирает коэффициенты a и b линии тренда?",
    "answers": [
      {
        "text": "np.polyfit()",
        "isCorrect": true
      },
      {
        "text": "np.polyval()",
        "isCorrect": false
      },
      {
        "text": "np.corrcoef()",
        "isCorrect": false
      },
      {
        "text": "np.append()",
        "isCorrect": false
      },
      {
        "text": "np.array()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 319,
    "question": "Что означает число 1 в третьем аргументе np.polyfit(x, y, 1)?",
    "answers": [
      {
        "text": "Прямую линию",
        "isCorrect": true
      },
      {
        "text": "Одну точку",
        "isCorrect": false
      },
      {
        "text": "Один выброс",
        "isCorrect": false
      },
      {
        "text": "Первую строку",
        "isCorrect": false
      },
      {
        "text": "Шаг между точками",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 320,
    "question": "Какая функция подставляет x в уравнение прямой?",
    "answers": [
      {
        "text": "np.polyval()",
        "isCorrect": true
      },
      {
        "text": "np.polyfit()",
        "isCorrect": false
      },
      {
        "text": "np.corrcoef()",
        "isCorrect": false
      },
      {
        "text": "np.append()",
        "isCorrect": false
      },
      {
        "text": "np.round()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 321,
    "question": "В уравнении линии тренда y = 4,71·x + 46,29, где x означает часы подготовки, а y балл, что означает коэффициент 4,71?",
    "answers": [
      {
        "text": "Каждый час подготовки прибавляет в среднем 4,71 балла",
        "isCorrect": true
      },
      {
        "text": "Балл студента без подготовки в среднем равен 4,71",
        "isCorrect": false
      },
      {
        "text": "Корреляция часов подготовки и балла равна 4,71",
        "isCorrect": false
      },
      {
        "text": "Средний балл всей группы студентов равен 4,71",
        "isCorrect": false
      },
      {
        "text": "Средние часы подготовки студентов равны 4,71",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 322,
    "question": "Какая функция NumPy добавляет новое значение, например точку выброса, в конец массива?",
    "answers": [
      {
        "text": "np.append()",
        "isCorrect": true
      },
      {
        "text": "np.polyval()",
        "isCorrect": false
      },
      {
        "text": "np.corrcoef()",
        "isCorrect": false
      },
      {
        "text": "np.array()",
        "isCorrect": false
      },
      {
        "text": "np.insert_one()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 323,
    "question": "Для 8 студентов корреляция часов подготовки и балла равна 0,998. Как изменился r после добавления студента с 10 часами и 40 баллами?",
    "answers": [
      {
        "text": "Снизился с 0,998 до 0,19",
        "isCorrect": true
      },
      {
        "text": "Вырос с 0,19 до 0,998",
        "isCorrect": false
      },
      {
        "text": "Снизился с 0,998 до -0,99",
        "isCorrect": false
      },
      {
        "text": "Не изменился",
        "isCorrect": false
      },
      {
        "text": "Снизился с 0,998 до 0,7",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 324,
    "question": "Почему диаграмму рассеяния строят до расчёта r?",
    "answers": [
      {
        "text": "На ней сразу виден выброс",
        "isCorrect": true
      },
      {
        "text": "Без неё r нельзя посчитать",
        "isCorrect": false
      },
      {
        "text": "Она задаёт коэффициенты a и b",
        "isCorrect": false
      },
      {
        "text": "Она удаляет пропуски из данных",
        "isCorrect": false
      },
      {
        "text": "Она сортирует точки по x",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 325,
    "question": "Что выведет следующий код?\nimport numpy as np\nx = np.array([1, 2, 3, 4])\ny = np.array([3, 5, 7, 9])\na, b = np.polyfit(x, y, 1)\nprint(round(a, 2), round(b, 2))",
    "answers": [
      {
        "text": "2.0 1.0",
        "isCorrect": true
      },
      {
        "text": "1.0 2.0",
        "isCorrect": false
      },
      {
        "text": "2.0 3.0",
        "isCorrect": false
      },
      {
        "text": "3.0 2.0",
        "isCorrect": false
      },
      {
        "text": "1.0 1.0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 326,
    "question": "Какое число выведет следующий код?\nimport numpy as np\nprint(np.polyval([2, 1], 5))",
    "answers": [
      {
        "text": "11",
        "isCorrect": true
      },
      {
        "text": "7",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": false
      },
      {
        "text": "12",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 327,
    "question": "Что выведет следующий код?\nimport numpy as np\nx = np.array([1, 2, 3, 4])\ny = np.array([8, 6, 4, 2])\nprint(\n    np.corrcoef(x, y).shape,\n    round(np.corrcoef(x, y)[0, 1], 2)\n)",
    "answers": [
      {
        "text": "(2, 2) -1.0",
        "isCorrect": true
      },
      {
        "text": "(2, 2) 1.0",
        "isCorrect": false
      },
      {
        "text": "(1, 1) -1.0",
        "isCorrect": false
      },
      {
        "text": "(4, 4) -1.0",
        "isCorrect": false
      },
      {
        "text": "(2,) -1.0",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 328,
    "question": "Какой шаг итогового проекта анализа данных выполняется сразу после загрузки данных?",
    "answers": [
      {
        "text": "Очистка",
        "isCorrect": true
      },
      {
        "text": "Расчёты",
        "isCorrect": false
      },
      {
        "text": "Графики",
        "isCorrect": false
      },
      {
        "text": "Сдача ноутбука",
        "isCorrect": false
      },
      {
        "text": "Запись вывода",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 329,
    "question": "Какой шаг итогового проекта включает pd.read_csv(), head() и info()?",
    "answers": [
      {
        "text": "Загрузка",
        "isCorrect": true
      },
      {
        "text": "Очистка",
        "isCorrect": false
      },
      {
        "text": "Расчёты",
        "isCorrect": false
      },
      {
        "text": "Графики",
        "isCorrect": false
      },
      {
        "text": "Сдача",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 330,
    "question": "Какой шаг итогового проекта включает обработку пропусков, дубликатов и типов данных?",
    "answers": [
      {
        "text": "Очистка",
        "isCorrect": true
      },
      {
        "text": "Загрузка",
        "isCorrect": false
      },
      {
        "text": "Расчёты",
        "isCorrect": false
      },
      {
        "text": "Графики",
        "isCorrect": false
      },
      {
        "text": "Вывод",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 331,
    "question": "Какой шаг итогового проекта включает describe(), groupby() и расчёт корреляции?",
    "answers": [
      {
        "text": "Расчёты",
        "isCorrect": true
      },
      {
        "text": "Очистка",
        "isCorrect": false
      },
      {
        "text": "Загрузка",
        "isCorrect": false
      },
      {
        "text": "Графики",
        "isCorrect": false
      },
      {
        "text": "Оформление",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 332,
    "question": "Что делает строка df = pd.concat([df, df.iloc[[0, 1]]], ignore_index=True)?",
    "answers": [
      {
        "text": "Добавляет в конец таблицы копии строк 0 и 1",
        "isCorrect": true
      },
      {
        "text": "Удаляет из таблицы строки 0 и 1 и копии",
        "isCorrect": false
      },
      {
        "text": "Заменяет значения строк 0 и 1 пропусками",
        "isCorrect": false
      },
      {
        "text": "Сортирует всю таблицу по строкам 0 и 1",
        "isCorrect": false
      },
      {
        "text": "Ставит значения строк 0 и 1 в индекс",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 333,
    "question": "Какая команда показывает число пропусков в каждом столбце таблицы?",
    "answers": [
      {
        "text": "df.isnull().sum()",
        "isCorrect": true
      },
      {
        "text": "df.duplicated().sum()",
        "isCorrect": false
      },
      {
        "text": "df.shape",
        "isCorrect": false
      },
      {
        "text": "df.dropna()",
        "isCorrect": false
      },
      {
        "text": "df.describe()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 334,
    "question": "Какая команда показывает число повторяющихся строк в таблице?",
    "answers": [
      {
        "text": "df.duplicated().sum()",
        "isCorrect": true
      },
      {
        "text": "df.isnull().sum()",
        "isCorrect": false
      },
      {
        "text": "df.drop_duplicates()",
        "isCorrect": false
      },
      {
        "text": "df.nunique()",
        "isCorrect": false
      },
      {
        "text": "df.info()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 335,
    "question": "Какая запись заполняет пропуски в столбце score медианой этого столбца?",
    "answers": [
      {
        "text": "df['score'].fillna(df['score'].median())",
        "isCorrect": true
      },
      {
        "text": "df['score'].fillna(df['score'].mean())",
        "isCorrect": false
      },
      {
        "text": "df['score'].dropna(df['score'].median())",
        "isCorrect": false
      },
      {
        "text": "df['score'].median(df['score'].fillna())",
        "isCorrect": false
      },
      {
        "text": "df['score'].replace(df['score'].median())",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 336,
    "question": "Какое значение использовано для заполнения пропусков баллов в итоговом проекте, чтобы не зависеть от выбросов?",
    "answers": [
      {
        "text": "Медиана",
        "isCorrect": true
      },
      {
        "text": "Среднее",
        "isCorrect": false
      },
      {
        "text": "Ноль",
        "isCorrect": false
      },
      {
        "text": "Мода",
        "isCorrect": false
      },
      {
        "text": "Максимум",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 337,
    "question": "Какой метод удаляет повторяющиеся строки из таблицы перед расчётами?",
    "answers": [
      {
        "text": "drop_duplicates()",
        "isCorrect": true
      },
      {
        "text": "duplicated()",
        "isCorrect": false
      },
      {
        "text": "dropna()",
        "isCorrect": false
      },
      {
        "text": "fillna()",
        "isCorrect": false
      },
      {
        "text": "remove_duplicates()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 338,
    "question": "Какая функция Pandas объединяет таблицу с копией её строк?",
    "answers": [
      {
        "text": "pd.concat()",
        "isCorrect": true
      },
      {
        "text": "pd.merge()",
        "isCorrect": false
      },
      {
        "text": "pd.cut()",
        "isCorrect": false
      },
      {
        "text": "pd.read_csv()",
        "isCorrect": false
      },
      {
        "text": "pd.melt()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 339,
    "question": "Какая запись выбирает коэффициент корреляции из результата np.corrcoef(df['hours'], df['score'])?",
    "answers": [
      {
        "text": "[0, 1]",
        "isCorrect": true
      },
      {
        "text": "[0, 0]",
        "isCorrect": false
      },
      {
        "text": "[1, 1]",
        "isCorrect": false
      },
      {
        "text": "[2, 2]",
        "isCorrect": false
      },
      {
        "text": "[1, 2]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 340,
    "question": "Какая функция создаёт рисунок с 4 областями для графиков?",
    "answers": [
      {
        "text": "plt.subplots(2, 2)",
        "isCorrect": true
      },
      {
        "text": "plt.subplots(1, 4)",
        "isCorrect": false
      },
      {
        "text": "plt.figure(4)",
        "isCorrect": false
      },
      {
        "text": "plt.subplots(4, 4)",
        "isCorrect": false
      },
      {
        "text": "plt.plot(2, 2)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 341,
    "question": "Как обратиться к правой нижней области рисунка, созданного plt.subplots(2, 2)?",
    "answers": [
      {
        "text": "axes[1, 1]",
        "isCorrect": true
      },
      {
        "text": "axes[0, 0]",
        "isCorrect": false
      },
      {
        "text": "axes[0, 1]",
        "isCorrect": false
      },
      {
        "text": "axes[1, 0]",
        "isCorrect": false
      },
      {
        "text": "axes[2, 2]",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 342,
    "question": "Какая область рисунка, созданного plt.subplots(2, 2), соответствует axes[0, 0]?",
    "answers": [
      {
        "text": "Левая верхняя",
        "isCorrect": true
      },
      {
        "text": "Правая верхняя",
        "isCorrect": false
      },
      {
        "text": "Левая нижняя",
        "isCorrect": false
      },
      {
        "text": "Правая нижняя",
        "isCorrect": false
      },
      {
        "text": "Центральная",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 343,
    "question": "Что делает функция plt.tight_layout()?",
    "answers": [
      {
        "text": "Убирает наложение подписей",
        "isCorrect": true
      },
      {
        "text": "Сохраняет рисунок в файл",
        "isCorrect": false
      },
      {
        "text": "Создаёт 4 области рисунка",
        "isCorrect": false
      },
      {
        "text": "Добавляет заголовок к области",
        "isCorrect": false
      },
      {
        "text": "Строит гистограмму баллов",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 344,
    "question": "Какая функция сохраняет рисунок с графиками в файл, например report.png?",
    "answers": [
      {
        "text": "plt.savefig()",
        "isCorrect": true
      },
      {
        "text": "plt.show()",
        "isCorrect": false
      },
      {
        "text": "plt.tight_layout()",
        "isCorrect": false
      },
      {
        "text": "plt.subplots()",
        "isCorrect": false
      },
      {
        "text": "plt.title()",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 345,
    "question": "Сколько строк должно быть в наборе данных итогового проекта?",
    "answers": [
      {
        "text": "Не менее 200",
        "isCorrect": true
      },
      {
        "text": "Не менее 60",
        "isCorrect": false
      },
      {
        "text": "Не менее 100",
        "isCorrect": false
      },
      {
        "text": "Не менее 500",
        "isCorrect": false
      },
      {
        "text": "Не менее 62",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 346,
    "question": "Сколько группировок нужно выполнить в расчётах итогового проекта?",
    "answers": [
      {
        "text": "Не менее 2",
        "isCorrect": true
      },
      {
        "text": "Не менее 1",
        "isCorrect": false
      },
      {
        "text": "Не менее 3",
        "isCorrect": false
      },
      {
        "text": "Не менее 4",
        "isCorrect": false
      },
      {
        "text": "Не менее 5",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 347,
    "question": "Какую команду Colab выполняют перед сдачей ноутбука итогового проекта?",
    "answers": [
      {
        "text": "«Перезапустить и выполнить все»",
        "isCorrect": true
      },
      {
        "text": "«Очистить все выходные данные»",
        "isCorrect": false
      },
      {
        "text": "«Сохранить копию на Диске»",
        "isCorrect": false
      },
      {
        "text": "«Подключить Google Drive»",
        "isCorrect": false
      },
      {
        "text": "«Изменить среду выполнения»",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 348,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({'score': [70, 80, None, 90, 80]})\ndf['score'] = df['score'].fillna(df['score'].median())\nprint(df['score'].sum())",
    "answers": [
      {
        "text": "400.0",
        "isCorrect": true
      },
      {
        "text": "395.0",
        "isCorrect": false
      },
      {
        "text": "320.0",
        "isCorrect": false
      },
      {
        "text": "405.0",
        "isCorrect": false
      },
      {
        "text": "nan",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 349,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'group': ['ИС-21', 'ИС-22', 'ИС-23'],\n    'score': [80, 75, 90]\n})\ndf = pd.concat([df, df.iloc[[0, 1]]], ignore_index=True)\nprint(df.duplicated().sum(), df.drop_duplicates().shape)",
    "answers": [
      {
        "text": "2 (3, 2)",
        "isCorrect": true
      },
      {
        "text": "2 (5, 2)",
        "isCorrect": false
      },
      {
        "text": "4 (3, 2)",
        "isCorrect": false
      },
      {
        "text": "0 (5, 2)",
        "isCorrect": false
      },
      {
        "text": "1 (4, 2)",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 350,
    "question": "Что выведет следующий код?\nimport pandas as pd\ndf = pd.DataFrame({\n    'group': ['ИС-21', 'ИС-22', 'ИС-21', 'ИС-22', 'ИС-21'],\n    'score': [80, 70, 90, 76, 85]\n})\nprint(df.groupby('group')['score'].agg(['mean', 'count']).loc['ИС-21'].tolist())",
    "answers": [
      {
        "text": "[85.0, 3.0]",
        "isCorrect": true
      },
      {
        "text": "[85.0, 2.0]",
        "isCorrect": false
      },
      {
        "text": "[255.0, 3.0]",
        "isCorrect": false
      },
      {
        "text": "[73.0, 2.0]",
        "isCorrect": false
      },
      {
        "text": "[80.2, 5.0]",
        "isCorrect": false
      }
    ]
  }
];
