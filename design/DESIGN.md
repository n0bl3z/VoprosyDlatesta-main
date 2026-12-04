# Экзамены — спецификация интерфейса

Макеты: [старт, 390 × 844](mockup-start-mobile.png), [тест, 390 × 844](mockup-quiz-mobile.png), [старт, 1280 × 800](mockup-start-desktop.png). Для реализации используйте размеры, тексты и состояния этой спецификации. Макеты показывают композицию светлой темы.

## Токены

```css
:root {
  color-scheme: light;
  --font-sans: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
  --text-xs: 12px;
  --text-sm: 14px;
  --text-base: 16px;
  --text-lg: 20px;
  --text-xl: 24px;
  --text-2xl: 30px;
  --text-score: 56px;
  --leading-body: 1.5;
  --leading-title: 1.25;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --radius-control: 12px;
  --radius-card: 18px;
  --target-min: 44px;
  --color-bg: #f5f6fc;
  --color-surface: #ffffff;
  --color-subtle: #f3f4f9;
  --color-text: #171a2d;
  --color-muted: #505972;
  --color-border: #dde1ee;
  --color-control-border: #8690a9;
  --color-primary: #5145cd;
  --color-primary-hover: #4438b5;
  --color-on-primary: #ffffff;
  --color-accent-text: #4135af;
  --color-accent-bg: #efedff;
  --color-focus: #584be5;
  --color-success: #126043;
  --color-success-bg: #e5f7ed;
  --color-error: #a42840;
  --color-error-bg: #fff0f2;
  --color-warning: #86510b;
  --color-warning-bg: #fff5dd;
  --color-overlay: rgb(23 26 45 / 52%);
  --shadow-card: 0 2px 8px rgb(23 26 45 / 4%);
  --shadow-dialog: 0 16px 48px rgb(23 26 45 / 20%);
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --color-bg: #111321;
  --color-surface: #1b1e30;
  --color-subtle: #24283d;
  --color-text: #f3f4fc;
  --color-muted: #b5bdd6;
  --color-border: #383e59;
  --color-control-border: #7781a1;
  --color-primary: #a69aff;
  --color-primary-hover: #beb4ff;
  --color-on-primary: #171331;
  --color-accent-text: #c8beff;
  --color-accent-bg: #30305a;
  --color-focus: #b4a8ff;
  --color-success: #89e3ba;
  --color-success-bg: #193b32;
  --color-error: #ffadbb;
  --color-error-bg: #482735;
  --color-warning: #ffd486;
  --color-warning-bg: #443619;
  --color-overlay: rgb(0 0 0 / 65%);
  --shadow-card: 0 2px 8px rgb(0 0 0 / 12%);
  --shadow-dialog: 0 16px 48px rgb(0 0 0 / 45%);
}
```

Основной текст 16/24, подписи 14/21, мелкие подписи и версия 12/18. Заголовки 700, подписи полей и кнопок 600, основной текст 400. У таймера, прогресса и результатов `font-variant-numeric: tabular-nums`. Панели с фоном `--color-surface`, рамкой 1 px `--color-border` и `--shadow-card`. Обводка `:focus-visible` 2 px `--color-focus` со смещением 2 px. Интерактивные элементы высотой от 44 px. Декоративные иконки скрыты от скринридера.

## Общая компоновка

- Шапка в общем потоке, высота от 60 px, фон `--color-surface` с нижней рамкой. Содержимое по ширине основного контейнера. Слева контурная иконка книги 20 px и «Экзамены» 16 px. Справа кнопка с именем и иконкой профиля, затем кнопка темы 44 × 44 px с отступом 8 px. При длинном имени многоточие, полное имя входит в доступное название «Сменить имя: {имя}». Иконка темы показывает действие, доступное название «Включить тёмную тему» / «Включить светлую тему». Сохраняем `localStorage` и учёт системной темы при первом визите.
- Версия `v1.9` из текущей разметки внизу в общем потоке, по центру. Шапка и версия общие для трёх экранов. Чтобы версия располагалась у нижнего края на коротких экранах, задаём странице `min-height: 100dvh` и вертикальный flex, основной области `flex: 1`. У подвала отступ сверху 24 px и снизу 16 px плюс безопасная зона. Версия уходит за пределы видимой области при длинном контенте.
- До 599 px поля страницы 16 px, панели 20 px, старт начинается через 16 px после шапки. До 359 px поля страницы и панели 12 px, промежутки между ячейками 6 px, имя допускает более раннее усечение. От 600 px поля 24 px, панели 24 px, отступ после шапки 32 px. От 900 px верхний отступ 40 px, ширина общей области до 1040 px. На 600–899 px старт и результаты до 696 px, тест от 600 px до 720 px. Страницы на 320 px и при увеличении масштаба прокручиваются вертикально; длинные названия и ответы переносятся.

## Старт и выбор предмета

- До 899 px одна панель. Порядок сверху вниз: подпись «Предмет» и кнопка с текущим названием и стрелкой вниз, через 20 px заголовок «Настройка теста» (24 px), через 16 px три показателя, через 24 px «Режим теста» и две радиостроки, через 20 px «Начать тест» на всю ширину. Текущий предмет виден сразу. Строка выбора предмета от 48 px. Для радиострок высота от 52 px, промежуток 8 px, подписи допускают перенос. Первичный CTA от 48 px.
- От 900 px старт занимает до 1040 px. Слева каталог 320 px, справа гибкая панель настройки, между ними 24 px. Заголовок каталога «Предметы» 20 px и поиск. Правая панель повторяет порядок мобильной, с заголовком 30 px и текстовым текущим предметом под подписью «Предмет». На десктопе каталог виден сразу.
- Сетка показателей `repeat(3, minmax(0, 1fr))` с зазором 8 px на телефоне и 12 px от 600 px. Ячейки с рамкой 1 px `--color-border`, радиусом 12 px, внутренним отступом 8 px на телефоне и 12 px от 600 px. Значение 24 px, подпись 12 px, выравнивание по центру. Выбранная строка режима использует акцентный фон и заполненный радиоиндикатор.
- Содержимое каталога строится из единого реестра `subjects` в порядке реестра. В текущей ветке есть четыре банка. JavaScript появляется в каталоге при наличии банка в реестре. Добавление предмета требует одной записи с именем и банком. Активная строка использует `--color-accent-bg`, `--color-accent-text` и галочку. Строки от 48 px, промежуток 4 px. Внутренняя область списка прокручивается при высоте свыше 384 px на десктопе; заголовок и поиск остаются видимыми. Локальный поиск по названию без учёта регистра, крайних пробелов и различия `ё/е`; очищение запроса кнопкой «Очистить поиск». Пустая выдача «Предметы не найдены». У предмета с пустым банком отключаем запуск, показываем «Нет доступных вопросов».
- На мобильном нажатие на строку предмета открывает нижнюю модальную панель «Предметы» на полную ширину, верхние углы 18 px, поля 16 px плюс безопасная зона снизу. Высота до `min(85dvh, 660px)`, поиск с подписью/плейсхолдером «Найти предмет» и кнопка «Закрыть» в закреплённой верхней части, только список прокручивается. При открытии фокус на заголовок или закрытие, чтобы клавиатура не перекрывала список. После выбора применяем предмет сразу, закрываем панель и возвращаем фокус на кнопку выбора. Закрытие также по Escape и нажатию на подложку, запрос сбрасывается при закрытии. Фокус остаётся внутри открытого диалога. При переходе через 900 px закрыть мобильный диалог и перевести фокус в десктопный каталог. Можно использовать `<dialog>` и нативные радиокнопки для каталога с `name` на группу и отдельной группой для режима.
- Режимы «40 вопросов с таймером» и «Все вопросы без таймера» доступны всем. В обычном режиме три равные колонки «40 / вопросов», «2,5 / балла за ответ», «45 / минут». Количество вопросов равно меньшему из размера доступного банка и лимита, балл за правильный ответ равен `100 / количество` с отображением до двух знаков. В режиме всех вопросов число берётся из действующего банка, в средней ячейке «% / результат», в правой «∞ / без таймера». Эти значения обновляются сразу после смены режима или предмета. Сохраняем текущий алгоритм выбора банка, перемешивания и подсчёта.

## Тест

- Каталог доступен до запуска и после завершения; в активном тесте предмет закреплён за попыткой. Контейнер до 720 px. Сверху панель статуса с тремя значениями «Вопрос 8 из 40», таймером `36:42`, «Верно: 6». Отступ панели 12 px, подписи 12–14 px, между строкой и полосой прогресса 8 px. Полоса 6 px, округлая, фон `--color-subtle`, заполнение `--color-primary`, процент по завершённым до текущего вопросам (`currentIndex / total`). В режиме всех вопросов вместо времени «∞» с доступной подписью «Без таймера». До 5 минут включительно таймер жёлтый, до 1 минуты красный, выделение статичное. Таймер обновляется без озвучивания каждую секунду.
- Через 12 px карточка вопроса. Заголовок 20 px (24 px на десктопе). Для нескольких ответов через 8 px подсказка «Выберите несколько вариантов ответа» с нейтральной акцентной подложкой. Через 16 px список вариантов. Строки от 48 px с отступами 10–12 px, зазор 8 px, слева плашка A/B/C… 28–32 px, справа индикатор выбора или результата. Текст переносится, включая длинные фрагменты кода. Для множественного выбора индикатор квадратный, состояние выбора доступно для озвучивания вместе с вариантом.
- Одиночный вариант фиксируется сразу. Множественный выбор можно менять до «Подтвердить ответ». Кнопка занимает всю ширину, активируется после первого выбора и отключается после проверки. После проверки заблокировать изменение вариантов и показать текущий текст обратной связи под списком. Статус обратной связи озвучивается один раз через `aria-live="polite"`. Отдельная нижняя строка через 16 px содержит «Выйти» слева и «Следующий вопрос» справа с оставшейся доступной шириной. Последняя кнопка «Завершить тест». До оценки кнопка перехода отключена. «Выйти» сохраняет текущий запрос подтверждения. Отмена оставляет попытку, подтверждение возвращает к настройкам.

| Состояние ответа | Отображение |
| --- | --- |
| По умолчанию | Фон `--color-surface`, рамка `--color-border`, подпись `--color-text`, плашка `--color-subtle`. |
| Наведение | Для доступных строк и устройств с `hover: hover` фон `--color-subtle`, рамка `--color-control-border`. |
| Выбран | Фон `--color-accent-bg`, рамка `--color-focus`, галочка и `aria-pressed="true"` для кнопки множественного выбора. |
| Правильный после проверки | Фон `--color-success-bg`, рамка и галочка `--color-success`, доступный статус «Правильный ответ». |
| Выбранный неправильный | Фон `--color-error-bg`, рамка и крестик `--color-error`, доступный статус «Неправильный ответ». |
| Остальные после проверки | Нейтральный фон и рамка, видимый текст сохраняет контраст. |

Основная кнопка `--color-primary` / `--color-on-primary`, при наведении `--color-primary-hover`. Отключённые кнопки `--color-subtle` / `--color-muted`, без эффекта наведения. «Выйти» нейтральная кнопка с рамкой. На новый вопрос и при переходе между экранами переводим фокус на заголовок или первый логичный интерактивный элемент, прокручиваем к началу нового содержимого.

## Результат и имя

- Панель результата до 696 px. Заголовок «Тест завершён!», название предмета попытки, крупный счёт 56 px с текущей единицей («из 100 баллов» в режиме с таймером, «%» в режиме всех вопросов), текущая иконка и сообщение по итогам. Ниже три равные ячейки «Правильных», «Неправильных», «Время» и CTA «Пройти ещё раз» на всю ширину. Повтор сразу запускает новую попытку с теми же параметрами. Вторичная кнопка «Выбрать предмет» возвращает к настройке, на мобильном открывает каталог, на десктопе фокусирует поиск. Подсчёт, остановка по таймеру и существующие вызовы Firebase/Discord сохраняются.
- Модал имени по центру, до 400 px, поля 24 px и отступ по краям экрана 16 px. Подложка `--color-overlay`, поверхность и тень диалога. При первом визите «Как вас зовут?» и «Введите ваше имя для отслеживания результатов»; при редактировании «Сменить имя» и «Введите новое имя». Поле «Ваше имя» имеет видимую подпись, `maxlength="30"`, высоту от 48 px и начальный фокус. «Сохранить» на всю ширину, срабатывает по Enter. После `trim` пустое значение даёт ошибку «Введите имя» под полем и `aria-invalid`; сохраняем имя существующим путём. Первый визит требует имени. При редактировании Escape и «Отмена» возвращают фокус к кнопке профиля.

## Проверка реализации

- На 320, 390, 768 и 1280 px: длинное имя, названия и варианты не создают горизонтальную прокрутку. При 12+ предметах самый нижний доступен прокруткой, поиск, очистка, пустая выдача и выбор работают касанием и клавиатурой.
- В обеих темах: старт с двумя режимами, неизменное состояние при отмене выхода, одиночный и множественный вопросы, таймер на отметках 5:00 / 1:00 / 0:00, результат, повтор и возврат к каталогу.
- Первый визит, смена и отмена смены имени; возврат фокуса после диалогов. Проверка `file://` с существующими скриптами и страницей без шага сборки.

## Запросы для генерации макетов

<details>
<summary>Тексты запросов для встроенного ImageGen</summary>

**Мобильный старт**

Use case: ui-mockup. High-fidelity flat browser viewport screenshot for a modern Russian exam practice site, no device frame, no address bar, no outside margin, no title outside UI, no gradients or illustrations. Inter-style type. Design system: cool off-white canvas #F5F6FC, solid white surface, hairline #DDE1EE, charcoal navy text #171A2D, slate secondary text #505972, strong iris #5145CD CTAs with white text, selected rows pale iris #EFEDFF. Friendly but spare, generous spacing, 18px rounded white cards, 12px rounded controls, small restrained line icons. Spell all Cyrillic exactly, and make it legible. Target screenshot 390×844, narrow portrait, use full height and full width. Header one row on white, bottom hairline: left small iris outlined book icon and semibold «Экзамены»; right rounded profile button with person icon and «Анна», then one compact moon icon toggle, all aligned. Version «v1.9» muted and centered in unobtrusive footer where space permits. Below header with 16px page gutters, white setup card, 20px padding. Small field label «Предмет». Full-width bordered subject picker trigger with stacked «Аппаратное обеспечение» if necessary, and down chevron. Next is large semibold heading «Настройка теста». Three-cell metrics row with compact equal columns: «40» / «вопросов», «2,5» / «балла за ответ», «45» / «минут». Then «Режим теста», stacked full-width 52px radio rows: selected pale violet «40 вопросов с таймером», unselected «Все вопросы без таймера». Full-width solid iris primary «Начать тест». All content top-aligned and clearly usable with a thumb; picker closed, one simple vertical column. Never use a bottom navigation bar.

**Мобильный тест**

Use case: ui-mockup. High-fidelity flat browser viewport screenshot for a modern Russian exam practice site, no device frame, no address bar, no outside margin, no title outside UI, no gradients or illustrations. Inter-style type. Design system: cool off-white canvas #F5F6FC, solid white surface, hairline #DDE1EE, charcoal navy text #171A2D, slate secondary text #505972, strong iris #5145CD CTAs with white text, selected rows pale iris #EFEDFF. Friendly but spare, generous spacing, 18px rounded white cards, 12px rounded controls, small restrained line icons. Spell all Cyrillic exactly, and make it legible. Target screenshot 390×844, narrow portrait, use full height and width. Header one row on white, bottom hairline: left small iris outlined book icon and semibold «Экзамены»; right rounded profile button with person icon and «Анна», then one compact moon icon toggle, all aligned. Version «v1.9» muted and centered in unobtrusive footer where space permits. 16px margin. Shallow white rounded status panel: a row «Вопрос 8 из 40», timer «36:42», «Верно: 6»; fine purple progress bar at 20%. Below white rounded card with heading «Какие устройства относятся к накопителям данных?» and small iris-tinted hint «Выберите несколько вариантов ответа». Five stacked rectangular answer rows with letter tiles on left and square checkboxes on right, text exactly «SSD», «Процессор», «Жёсткий диск», «Видеокарта», «Оперативная память». A and C are selected in violet, B/D/E neutral. After five options show solid full-width iris «Подтвердить ответ», then low-emphasis «Выйти» left and a larger disabled «Следующий вопрос» button right. No footer crowding, no bottom navigation. Show only the quiz UI. The attached image is the exact UI and copy reference. Make the canvas noticeably narrower and taller, at the typical modern smartphone screenshot ratio 390:844 (width is only 46% of height). Keep the full header, every answer row and both navigation buttons legible and fully inside the frame. Let the page use additional vertical breathing room, keep single-column flow, and put the small version in the flow footer. No device frame.

**Старт на десктопе**

Use case: ui-mockup. High-fidelity flat browser viewport screenshot for a modern Russian exam practice site, no device frame, no address bar, no outside margin, no title outside UI, no gradients or illustrations. Inter-style type. Design system: cool off-white canvas #F5F6FC, solid white surface, hairline #DDE1EE, charcoal navy text #171A2D, slate secondary text #505972, strong iris #5145CD CTAs with white text, selected rows pale iris #EFEDFF. Friendly but spare, generous spacing, 18px rounded white cards, 12px rounded controls, small restrained line icons. Spell all Cyrillic exactly, and make it legible. Desktop screenshot landscape 1280×800 composition. Header one row on white, bottom hairline: left small iris outlined book icon and semibold «Экзамены»; right rounded profile button with person icon and «Анна», then one compact moon icon toggle, all aligned. Version «v1.9» muted and centered in unobtrusive footer where space permits. Centered max 1040px content, starts 40px below header, two white cards aligned to top with 24px gap. Left catalog column 320px with heading «Предметы», search field placeholder «Найти предмет», then separate rows «Аппаратное обеспечение» (pale iris and checkmark), «Инновационные технологии», «Основы C++», «WinAPI». Right 696px setup card with 24px inset, small «Предмет», medium semibold current subject «Аппаратное обеспечение», then large «Настройка теста». Three equal quiet metric cells in one row: «40» / «вопросов», «2,5» / «балла за ответ», «45» / «минут». Section label «Режим теста», two stacked bordered radio rows «40 вопросов с таймером» (active pastel tint) and «Все вопросы без таймера». Full-width purple CTA «Начать тест». No navigation at bottom, no cards beyond the two main panels. The attached image is a composition reference. Render a genuinely wide 16:10 screenshot, with ample horizontal canvas gutters. Match the design and copy but give the two cards together about 81% of the total frame width. Use short comfortable desktop rows and place the footer at the very bottom. WIDE 16:10 horizontal landscape, never a square or tall canvas.

</details>
