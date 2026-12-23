export type PortfolioCategory =
  | "Все"
  | "AI & LLM"
  | "AI & автоматизация"
  | "Автоматизация"
  | "Продукты"
  | "Лендинги"
  | "Интернет‑магазины"
  | "Админ‑панели"
  | "Telegram‑боты";

export type PortfolioLink = {
  href: string;
  label: string;
};

export type PortfolioShot = {
  src: string;
  label: string;
};

export type PortfolioCaseStudy = {
  icon: string;
  accent: "route" | "review" | "support" | "documents";
  role: string;
  workflow: string[];
  engineering: string[];
  validation: string;
  availability: string;
  validationTitle?: string;
  contribution?: string;
  diagram?: boolean;
};

export type PortfolioItem = {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "Все">;
  description: string;
  stack: string[];
  href?: string;
  links?: PortfolioLink[];
  shots?: PortfolioShot[];
  image?: string;
  video?: string;
  poster?: string;
  caseStudy?: PortfolioCaseStudy;
};

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const portfolioCategories: PortfolioCategory[] = [
  "Все",
  "AI & LLM",
  "AI & автоматизация",
  "Автоматизация",
  "Продукты",
  "Лендинги",
  "Интернет‑магазины",
  "Админ‑панели",
  "Telegram‑боты"
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: "osk-ai-logistics",
    title: "OSK AI Logistics",
    category: "AI & автоматизация",
    description:
      "Автоматизация обработки заявок на автоперевозку: от неструктурированного клиентского сообщения до проверенного расчёта стоимости и коммерческого предложения. LLM извлекает данные, но не определяет цену и не отправляет предложение без подтверждения оператора.",
    caseStudy: {
      icon: asset("/works/osk-logistics-mark.svg?v=06ab397"),
      accent: "route",
      role: "Транспортная логистика · Operations",
      workflow: ["Заявка", "Сверка данных", "Расчёт и КП"],
      engineering: ["Структурированное извлечение данных с OpenRouter", "Прозрачный тариф, маршрут и контроль загрузки", "Блокировка расчёта при пропусках или перегрузе; подтверждение оператором"],
      validation: "В контрольном живом запросе извлечено 6 из 6 заданных полей за 3,72 с. Это результат одного запроса, не общая точность модели.",
      availability: "В открытом сценарии три подготовленные заявки: штатная, неполная и с перегрузом. Ставки условные. Локальная версия подключает OpenRouter и OSRM."
    },
    stack: ["Node.js", "OpenRouter", "OSRM / OpenStreetMap", "Workflow Automation"],
    shots: [{ src: asset("/works/osk-ai-logistics-workspace.png?v=06ab397"), label: "Расчёт и подтверждение заявки" }, { src: asset("/works/osk-ai-logistics-mobile.png?v=06ab397"), label: "Расчёт на телефоне" }, { src: asset("/works/osk-ai-logistics-mobile-intake.png?v=06ab397"), label: "Приём заявки" }],
    links: [
      { href: "https://wixef.github.io/osk-ai-logistics/", label: "Открыть интерактивный сценарий →" },
      { href: "https://github.com/wixef/osk-ai-logistics", label: "GitHub · код и тесты →" }
    ]
  },
  {
    id: "osk-ai-code-reviewer",
    title: "OSK AI Code Reviewer",
    category: "AI & LLM",
    description:
      "Инженерный инструмент для проверки изменений кода перед слиянием. Связывает AI-замечания с конкретными строками diff, отдельно показывает результаты тестов и оставляет решение о принятии изменений разработчику.",
    caseStudy: {
      icon: asset("/works/osk-review-mark.svg?v=06ab397"),
      accent: "review",
      role: "Инженерная продуктивность · Developer tools",
      workflow: ["Изменения кода", "Проверка замечаний", "Решение"],
      engineering: ["Импорт GitHub PR и unified diff", "Привязка замечаний к точной строке diff и цитате", "Четыре контрольных этапа, SHA-256 и журнал решений", "Экспорт отчёта с доказательствами и происхождением тестов"],
      validation: "В двух контрольных запросах бесплатные модели обнаружили преднамеренный баг и указали точную изменённую строку. Неподтверждённые ссылки отбрасываются валидатором.",
      availability: "Открытый сценарий содержит подготовленные изменения и отчёты. Локальный backend выполняет живое AI-ревью без автоматического merge и исполнения чужого кода."
    },
    stack: ["Node.js", "OpenRouter", "GitHub API", "Evidence Validation"],
    shots: [{ src: asset("/works/osk-ai-code-review-workspace.png?v=06ab397"), label: "Ревью изменений, результаты тестов и решение" }, { src: asset("/works/osk-ai-code-review-mobile.png?v=06ab397"), label: "Замечание на телефоне" }, { src: asset("/works/osk-ai-code-review-mobile-gates.png?v=06ab397"), label: "Контрольные этапы" }],
    links: [
      { href: "https://wixef.github.io/osk-ai-code-reviewer/", label: "Открыть интерактивный сценарий →" },
      { href: "https://github.com/wixef/osk-ai-code-reviewer", label: "GitHub · код и тесты →" }
    ]
  },
  {
    id: "osk-ai-support",
    title: "OSK AI Support",
    category: "AI & автоматизация",
    description: "Рабочее пространство оператора поддержки: принимает обращения, подбирает статьи базы знаний, формирует классификацию и черновик ответа. Спорные или неизвестные запросы передаются человеку; автоматической отправки сообщений клиентам нет.",
    caseStudy: {
      icon: asset("/works/osk-support-mark.svg"),
      accent: "support",
      role: "Клиентская поддержка · Совместный кейс OSK",
      workflow: ["Обращение", "База знаний и черновик", "Решение оператора"],
      engineering: ["Поиск релевантных статей и ограниченный контекст для модели", "Проверка структуры, источников и защитная эскалация", "Черновики, история обработки и ручное подтверждение"],
      validationTitle: "Проверяемая реализация",
      validation: "Независимо проверено: 19 из 19 автотестов и сквозные сценарии на компьютере и телефоне. Живой ответ модели пока не подтверждён: бесплатный провайдер возвращал 429 и 502.",
      availability: "Открытое рабочее пространство работает на локальных правилах и базе знаний; живой AI требует отдельного локального backend с ключом OpenRouter.",
      contribution: "Командная работа в рамках OSK Studio совместно с Данилом Беженарём."
    },
    stack: ["Node.js", "OpenRouter", "Knowledge Base", "Human-in-the-loop"],
    shots: [{ src: asset("/works/osk-ai-support-workspace.png"), label: "Обработка обращения и черновик ответа" }, { src: asset("/works/osk-ai-support-mobile.png"), label: "Рабочий экран на телефоне" }],
    links: [
      { href: "https://daniilbezhenar.github.io/osk-ai-support/", label: "Открыть интерактивный сценарий →" },
      { href: "https://github.com/DaniilBezhenar/osk-ai-support", label: "GitHub · код и тесты →" }
    ]
  },
  {
    id: "osk-ai-documents",
    title: "OSK AI Documents",
    category: "AI & автоматизация",
    description: "Локальный инструмент обработки счетов и накладных: извлечение данных из PDF или изображения, сверка с оригиналом, ручное подтверждение и выгрузка в CSV. Не заменяет бухгалтерскую систему или юридически значимый ЭДО.",
    caseStudy: {
      icon: asset("/works/osk-documents-mark.svg"),
      accent: "documents",
      role: "Обработка документов · Совместный кейс OSK",
      workflow: ["Загрузка документа", "Извлечение и сверка", "Подтверждение и CSV"],
      engineering: ["Структурированное извлечение реквизитов и строк", "Детерминированная проверка сумм, обязательных полей и дубликатов", "Оригинал для ручной сверки; экспорт после подтверждения"],
      validationTitle: "Проверяемая реализация",
      validation: "18 автотестов пройдены в локальном прогоне. По опубликованному отчёту, два текстовых PDF: 24 из 24 ожидаемых полей; отдельный PNG через OCR: 14 из 14 полей и две обнаруженные арифметические ошибки. Результаты относятся к синтетическому тестовому набору.",
      availability: "Исходники и запуск доступны на GitHub. Скриншоты реального рабочего пространства на синтетических документах. Живой AI подключается через локальный backend; публичный хостинг пока не настроен.",
      contribution: "Командная работа в рамках OSK Studio совместно с Данилом Беженарём."
    },
    stack: ["Document AI", "OpenRouter", "OCR / PDF", "CSV Export"],
    shots: [{ src: asset("/works/osk-ai-documents-workspace.png"), label: "Сверка документа и выявленные расхождения" }, { src: asset("/works/osk-ai-documents-mobile.png"), label: "Мобильный экран сверки" }, { src: asset("/works/osk-ai-documents-mobile-preview.png"), label: "Просмотр оригинала" }],
    links: [{ href: "https://github.com/DaniilBezhenar/osk-ai-documents", label: "GitHub · код и тесты →" }]
  },
{
    id: "osk-ai",
    title: "OSK AI — Оскар",
    category: "AI & LLM",
    description:
      "Desktop AI-ассистент для macOS с поддержкой локальных моделей через Ollama и облачных моделей через OpenRouter. Объединяет режимы Ask, Agent, Plan и Auto; умеет работать с контекстом проекта и файлами, выполнять действия через терминал и HTTP, обращаться к локальным серверам и браузеру через Playwright. Есть голосовой ввод и озвучивание ответов. Продукт находится в активной разработке: отдельные интеграции и голосовые сценарии продолжают дорабатываться.",
    stack: ["AI Assistant","Local & Cloud LLM","Agent Workflows","Voice Interface"],
    shots: [{ src: asset("/works/osk-ai-assistant.webp"), label: "Оскар — рабочее пространство" }]
  },
{
    id: "osk-leads",
    title: "OSK Leads",
    category: "AI & автоматизация",
    description:
      "Инструмент поиска и обработки потенциальных клиентов. Собирает компании из 2ГИС, Яндекс Карт и Telegram, помогает находить бизнесы без сайта, оценивает лиды с помощью AI и ведёт их по этапам работы. Дополнительный модуль автоматизирует отправку подготовленных сообщений в поддерживаемых каналах. Используется в рабочих процессах OSK Studio.",
    stack: ["AI Lead Scoring","Lead Generation","Workflow Automation","Data Collection"],
    shots: [{ src: asset("/works/osk-leads.jpg"), label: "Воронка" }]
  },
{
    id: "llm-assistant",
    title: "LLM Real-time Assistant",
    category: "AI & LLM",
    description:
      "Экспериментальный desktop-прототип, который обрабатывает контекст экрана и звука и передаёт данные в LLM API для ответов в реальном времени. Показывает направление работы с мультимодальным контекстом; прототип требует дальнейшей проверки и развития.",
    stack: ["LLM Integration","Realtime Context","Audio & Screen Context","Prototype"]
  },
{
    id: "tiktok-publisher",
    title: "TikTok Publisher",
    category: "Автоматизация",
    description:
      "Инструмент автоматизации публикаций: подготовка видео, очередь задач и управление загрузкой через браузерную автоматизацию на Python и Playwright. Проектный внутренний инструмент, не публичный сервис.",
    stack: ["Browser Automation","Task Queue","Publishing Workflow","Python"]
  },
{
    id: "osk-platform",
    title: "Platform · Genesis · Control",
    category: "Автоматизация",
    description:
      "Внутренняя операционная система OSK Studio. Platform объединяет лиды, задачи, команду, скрипты и коммерческие предложения. Genesis превращает отраслевые шаблоны в готовые сайты и собирает проект для передачи клиенту. Control позволяет управлять контентом сайта после запуска. Вместе инструменты связывают процессы студии от первого контакта до поддержки сайта.",
    stack: ["CRM & Operations","Workflow Automation","Site Production","Content Control"],
    shots: [
      { src: asset("/works/osk-platform.jpg"), label: "Platform" },
      { src: asset("/works/osk-platform-leads.jpg"), label: "Лиды" },
      { src: asset("/works/osk-genesis.jpg"), label: "Genesis" }
    ],
    links: [
      { href: "https://osk-studio.com/genesis/m/furn", label: "Макет мебели →" },
      { href: "https://osk-studio.com/genesis/m/dealer", label: "Макет дилера →" }
    ]
  },
{
    id: "hr-crm",
    title: "HR CRM / Recruiting",
    category: "Автоматизация",
    description:
      "CRM для рекрутинга на Django. Помогает вести кандидатов по этапам, хранить информацию о подборе, просматривать статистику и работать с данными из hh.ru через API. Backend построен на Django и PostgreSQL.",
    stack: ["Recruiting CRM","Candidate Pipeline","Analytics","API Integration"]
  },
{
    id: "subscription-service",
    title: "Telegram-сервис подписки",
    category: "Автоматизация",
    description:
      "Telegram-бот с подписочной моделью: принимает оплату, управляет сроком доступа и автоматически выдаёт подключение. Backend на Python и FastAPI, PostgreSQL, webhooks, Docker и nginx.",
    stack: ["Payment Automation","Webhooks","Auto Provisioning","Telegram Bot"],
    href: "https://t.me/mogged_vpn_bot"
  },
{
    id: "osk-audio",
    title: "OSK AUDIO",
    category: "Продукты",
    description:
      "Desktop-приложение для разговоров и холодных звонков с настраиваемыми аудиоблоками. Фразы назначаются на кнопки и запускаются глобальными сочетаниями клавиш без переключения между окнами. Инструмент автоматизирует повторяющиеся действия во время коммуникации.",
    stack: ["Desktop Productivity","Hotkey Automation","Audio Workflows","macOS"],
    shots: [{ src: asset("/works/osk-audio.jpg"), label: "Саундборд" }]
  },
{
    id: "osk-studio",
    title: "OSK Studio",
    category: "Продукты",
    description:
      "Веб-студия, которую я основал и развиваю. Работаю с клиентами и командой, выстраиваю процессы и отвечаю за путь проекта от задачи и оценки до запуска и поддержки. Это предпринимательская база, на которой создаются внутренние продукты и инструменты автоматизации.",
    stack: ["Product Ownership","B2B","Business Operations"],
    href: "https://osk-studio.com",
    shots: [
      { src: asset("/works/osk-studio-home.jpg"), label: "Публичный сайт OSK Studio" },
      { src: asset("/works/osk-studio-projects.jpg"), label: "Клиентские проекты" },
      { src: asset("/works/osk-studio-process.jpg"), label: "Рабочий процесс студии" },
      { src: asset("/works/osk-studio-mobile.jpg"), label: "Мобильная версия сайта" }
    ]
  },
{
    id: "centr-shtor",
    title: "Центр штор",
    category: "Интернет‑магазины",
    description:
      "Многостраничный интернет-магазин штор и текстиля с каталогом, карточками товаров и адаптивной структурой разделов.",
    stack: ["E-commerce", "Каталог", "Наш дизайн"],
    href: "https://pavlin-nsk.ru/",
    video: asset("/works/centr-shtor.mp4"),
    poster: asset("/works/posters/centr-shtor.mp4.png")
  },
{
    id: "elisheba",
    title: "ELISHEBA",
    category: "Интернет‑магазины",
    description:
      "Интернет-магазин с каталогом и карточками товаров, адаптированный для мобильных устройств.",
    stack: ["E-commerce", "Каталог", "Mobile First"],
    video: asset("/works/elisheba.mp4"),
    poster: asset("/works/posters/elisheba.mp4.png")
  },
{
    id: "clothes-custom",
    title: "Одежда на заказ",
    category: "Интернет‑магазины",
    description:
      "Сайт заказа одежды с интерактивным конструктором принта для футболок.",
    stack: ["Каталог", "Конструктор", "UI"],
    video: asset("/works/clothes-custom.mp4"),
    poster: asset("/works/posters/clothes-custom.mp4.png")
  },
{
    id: "kislorod",
    title: "KISLOROD",
    category: "Лендинги",
    description:
      "Промо-сайт для медийного проекта. Адаптивная посадочная страница с акцентом на визуальную подачу и аудиторию автора.",
    stack: ["Landing", "Адаптив", "Наш дизайн"],
    href: "https://kislorodmedia.ru/",
    video: asset("/works/kislorod.mp4"),
    poster: asset("/works/posters/kislorod.mp4.png")
  },
{
    id: "sib-lombard",
    title: "Сиб Ломбард",
    category: "Лендинги",
    description:
      "Сайт ломбарда с адаптивной версткой и калькулятором предварительного расчёта залога.",
    stack: ["Landing", "Калькулятор", "Адаптив"],
    href: "https://sib-lombard.ru",
    video: asset("/works/sib-lombard.mp4"),
    poster: asset("/works/posters/sib-lombard.mp4.png")
  },
{
    id: "billposter",
    title: "BillPoster",
    category: "Лендинги",
    description:
      "Сайт сервиса наружного размещения объявлений с калькулятором расчёта стоимости услуг.",
    stack: ["Landing", "Калькулятор", "UI"],
    href: "https://bill-poster.ru",
    video: asset("/works/billposter.mp4"),
    poster: asset("/works/posters/billposter.mp4.png")
  },
{
    id: "master-sborki",
    title: "Мастер Сборки",
    category: "Лендинги",
    description:
      "Сайт компании по сборке мебели и оборудования с описанием услуг и формой обращения.",
    stack: ["Landing", "Услуги", "Быстрый запуск"],
    video: asset("/works/master-sborki.mp4"),
    poster: asset("/works/posters/master-sborki.mp4.png")
  },
{
    id: "pobeda-cinema",
    title: "Кинотеатр",
    category: "Лендинги",
    description:
      "Сайт кинотеатра с расписанием сеансов и сценарием онлайн-бронирования билетов.",
    stack: ["Landing", "Расписание", "Бронирование"],
    video: asset("/works/pobeda kinoteatr.mp4"),
    poster: asset("/works/posters/pobeda kinoteatr.mp4.png")
  },
{
    id: "portfolio-site",
    title: "Портфолио сайт",
    category: "Лендинги",
    description:
      "Персональный сайт-портфолио с презентацией работ и анимацией интерфейса.",
    stack: ["Portfolio", "Motion", "UI"],
    video: asset("/works/portfolio-site.mp4"),
    poster: asset("/works/posters/portfolio-site.mp4.png")
  }
]
