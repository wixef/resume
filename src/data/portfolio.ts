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
      "Веб-сервис автоматизации заявок на автоперевозку: извлечение данных из сообщения с помощью OpenRouter, проверка полей, построение маршрута через OSRM, детерминированный расчёт тарифа, подтверждение логистом и экспорт КП. В контрольном живом запросе AI извлёк 6 из 6 заданных полей за 3,72 секунды. Открытый интерактивный сценарий использует подготовленные данные; полноценный AI-разбор проверен в локальном backend. Мой вклад — постановка сценария, разработка и приёмка с AI-инструментами.",
    stack: ["Node.js", "OpenRouter", "OSRM / OpenStreetMap", "Workflow Automation"],
    shots: [{ src: asset("/works/osk-ai-logistics-workspace.png"), label: "Расчёт и подтверждение заявки" }, { src: asset("/works/osk-ai-logistics-mobile.png"), label: "Мобильное рабочее пространство" }],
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
      "Сервис AI-ревью GitHub PR и unified diff: показывает изменённые строки, независимые результаты тестов и структурированные замечания OpenRouter; валидирует файл, строку и точную цитату, а решение оставляет человеку. В контрольном живом запросе модель обнаружила преднамеренный баг и привязала его к реальной строке кода. Нет автоматического merge, комментариев или исполнения чужого кода. В интерактивном сценарии используются подготовленные изменения; реальные запросы OpenRouter выполняются локальным backend. Мой вклад — постановка требований, разработка и приёмка с AI-инструментами.",
    stack: ["Node.js", "OpenRouter", "GitHub API", "Evidence Validation"],
    shots: [{ src: asset("/works/osk-ai-code-review-workspace.png"), label: "Ревью изменений, результаты тестов и решение" }, { src: asset("/works/osk-ai-code-review-mobile.png"), label: "Мобильная версия" }],
    links: [
      { href: "https://wixef.github.io/osk-ai-code-reviewer/", label: "Открыть интерактивный сценарий →" },
      { href: "https://github.com/wixef/osk-ai-code-reviewer", label: "GitHub · код и тесты →" }
    ]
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
    href: "https://osk-studio.com"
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
    video: asset("/works/elisheba.mp4")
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
