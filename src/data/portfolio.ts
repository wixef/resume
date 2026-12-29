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
      "Самостоятельный AI-проект для обработки заявок на грузоперевозку. Извлекает данные из текста, рассчитывает маршрут и стоимость перевозки, готовит коммерческое предложение для подтверждения оператором. Публичная страница включает подготовленные примеры.",
    caseStudy: {
      icon: asset("/works/osk-logistics-mark.svg?v=06ab397"),
      accent: "route",
      role: "Самостоятельный проект · Логистика",
      workflow: ["Заявка", "Сверка данных", "Расчёт и КП"],
      engineering: ["LLM через OpenRouter извлекает поля заявки в JSON", "Node.js валидирует данные, OSRM рассчитывает маршрут, код — тариф", "Некорректные данные блокируют расчёт до уточнения оператором"],
    },
    stack: ["Node.js", "OpenRouter", "OSRM / OpenStreetMap", "Workflow Automation"],
    shots: [{ src: asset("/works/osk-ai-logistics-workspace.png?v=06ab397"), label: "Расчёт и подтверждение заявки" }, { src: asset("/works/osk-ai-logistics-mobile.png?v=06ab397"), label: "Расчёт на телефоне" }, { src: asset("/works/osk-ai-logistics-mobile-intake.png?v=06ab397"), label: "Приём заявки" }],
    links: [
      { href: "https://wixef.github.io/osk-ai-logistics/", label: "Интерактивная проверка →" },
      { href: "https://github.com/wixef/osk-ai-logistics", label: "GitHub →" }
    ]
  },
  {
    id: "osk-ai-code-reviewer",
    title: "OSK AI Code Reviewer",
    category: "AI & LLM",
    description:
      "Самостоятельный AI-проект для ревью кода перед слиянием изменений. Находит потенциальные ошибки, привязывает замечания к строкам кода и помогает разработчику принять решение. Публичная страница показывает подготовленные отчёты; живой OpenRouter доступен в локальной версии.",
    caseStudy: {
      icon: asset("/works/osk-review-mark.svg?v=06ab397"),
      accent: "review",
      role: "Самостоятельный проект · Ревью кода",
      workflow: ["Изменения кода", "Проверка замечаний", "Решение"],
      engineering: ["GitHub API получает изменения PR в формате diff", "LLM анализирует изменения, валидатор сверяет строки и цитаты", "Разработчик проверяет замечания и принимает решение о слиянии"],
    },
    stack: ["Node.js", "OpenRouter", "GitHub API", "Evidence Validation"],
    shots: [{ src: asset("/works/osk-ai-code-review-workspace.png?v=06ab397"), label: "Ревью изменений, результаты тестов и решение" }, { src: asset("/works/osk-ai-code-review-mobile.png?v=06ab397"), label: "Замечание на телефоне" }, { src: asset("/works/osk-ai-code-review-mobile-gates.png?v=06ab397"), label: "Контрольные этапы" }],
    links: [
      { href: "https://wixef.github.io/osk-ai-code-reviewer/", label: "Интерактивная проверка →" },
      { href: "https://github.com/wixef/osk-ai-code-reviewer", label: "GitHub →" }
    ]
  },
  {
    id: "osk-ai-support",
    title: "OSK AI Support",
    category: "AI & автоматизация",
    description: "Прототип помощника для службы поддержки. Классифицирует обращения, подбирает информацию из базы знаний и готовит черновики ответов. Сложные случаи передаются оператору. Публичная страница использует синтетические данные и не отправляет сообщения.",
    caseStudy: {
      icon: asset("/works/osk-support-mark.svg"),
      accent: "support",
      role: "Командный проект · Поддержка",
      workflow: ["Обращение", "База знаний и черновик", "Решение оператора"],
      engineering: ["Поиск релевантных статей и передача контекста в LLM", "Проверка структуры и источников ответа", "Эскалация сложных обращений и подтверждение черновика оператором"],
      contribution: "Командная разработка · репозиторий Данила Беженаря."
    },
    stack: ["Node.js", "OpenRouter", "Knowledge Base", "Human-in-the-loop"],
    shots: [{ src: asset("/works/osk-ai-support-workspace.png"), label: "Обработка обращения и черновик ответа" }, { src: asset("/works/osk-ai-support-mobile.png"), label: "Рабочий экран на телефоне" }],
    links: [
      { href: "https://daniilbezhenar.github.io/osk-ai-support/", label: "Интерактивная проверка →" },
      { href: "https://github.com/DaniilBezhenar/osk-ai-support", label: "GitHub →" }
    ]
  },
  {
    id: "osk-ai-documents",
    title: "OSK AI Documents",
    category: "AI & автоматизация",
    description: "Командный проект для обработки счетов и накладных. Извлекает данные из PDF и изображений, выявляет расхождения и выгружает проверенные данные в CSV.",
    caseStudy: {
      icon: asset("/works/osk-documents-mark.svg"),
      accent: "documents",
      role: "Командный проект · Документы",
      workflow: ["Загрузка документа", "Извлечение и сверка", "Подтверждение и CSV"],
      engineering: ["Извлечение реквизитов и строк из PDF и изображений через OpenRouter", "Валидация сумм, обязательных полей и дубликатов", "Сверка с оригиналом и экспорт CSV после подтверждения"],
      contribution: "Командная разработка · репозиторий Данила Беженаря."
    },
    stack: ["Document AI", "OpenRouter", "OCR / PDF", "CSV Export"],
    shots: [{ src: asset("/works/osk-ai-documents-workspace.png"), label: "Сверка документа и выявленные расхождения" }, { src: asset("/works/osk-ai-documents-mobile.png"), label: "Мобильный экран сверки" }, { src: asset("/works/osk-ai-documents-mobile-preview.png"), label: "Просмотр оригинала" }],
    links: [{ href: "https://github.com/DaniilBezhenar/osk-ai-documents", label: "GitHub →" }]
  },
{
    id: "osk-ai",
    title: "OSK AI — Оскар",
    category: "AI & LLM",
    description:
      "Собственный AI-ассистент для macOS с локальными и облачными моделями. Работает с файлами и контекстом проекта, выполняет задачи через терминал, API и браузер. Поддерживает агентные режимы и голосовой интерфейс.",
    stack: ["AI Assistant","Local & Cloud LLM","Agent Workflows","Voice Interface"],
    shots: [{ src: asset("/works/osk-ai-assistant.webp"), label: "Оскар — рабочее пространство" }]
  },
{
    id: "osk-leads",
    title: "OSK Leads",
    category: "AI & автоматизация",
    description:
      "Инструмент поиска и обработки потенциальных клиентов. Собирает компании из 2ГИС, помогает находить бизнесы без сайта, оценивает лиды с помощью AI и ведёт их по этапам работы. Используется в рабочих процессах OSK Studio.",
    stack: ["AI Lead Scoring","Lead Generation","Workflow Automation","Data Collection"],
    shots: [{ src: asset("/works/osk-leads.jpg"), label: "Воронка" }]
  },
{
    id: "llm-assistant",
    title: "LLM Real-time Assistant",
    category: "AI & LLM",
    description:
      "Прототип ассистента, который передаёт контекст экрана и звука в LLM для ответов в реальном времени.",
    stack: ["LLM Integration","Realtime Context","Audio & Screen Context","Prototype"]
  },
{
    id: "tiktok-publisher",
    title: "TikTok Publisher",
    category: "Автоматизация",
    description:
      "Инструмент автоматизации публикаций: подготовка видео, очередь задач и управление загрузкой через браузерную автоматизацию на Python и Playwright.",
    stack: ["Python","Playwright","Task Queue","Browser Automation"]
  },
{
    id: "osk-platform",
    title: "Platform · Genesis · Control",
    category: "Автоматизация",
    description:
      "Внутренние инструменты OSK Studio. Platform — CRM: лиды со статусами, задачи, командная работа, скрипты и коммерческие предложения. Genesis превращает отраслевые шаблоны в готовые сайты и собирает проект для передачи клиенту. Control позволяет управлять контентом сайта после запуска. Вместе инструменты связывают процессы студии от первого контакта до поддержки сайта.",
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
    stack: ["Django","PostgreSQL","HH API","Recruiting CRM"]
  },
{
    id: "subscription-service",
    title: "Telegram-сервис подписки",
    category: "Автоматизация",
    description:
      "Telegram-бот с подписочной моделью: принимает оплату, управляет сроком доступа и автоматически выдаёт подключение. Backend на Python и FastAPI, PostgreSQL, webhooks, Docker и nginx.",
    stack: ["Python","FastAPI","PostgreSQL","Docker"],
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
      "Веб-студия, которую я основал. Занимаюсь клиентскими веб-задачами, организацией рабочих процессов и разработкой внутренних инструментов, в том числе CRM и сервисов автоматизации.",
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
    title: "Центр штор «Павлин»",
    category: "Интернет‑магазины",
    description:
      "Коммерческий веб-проект: интернет-магазин штор и текстиля с большим каталогом. Самостоятельно выполнил дизайн, разработку, запуск, SEO и сопровождение.",
    stack: ["E-commerce", "Каталог", "SEO", "Сопровождение"],
    video: asset("/works/centr-shtor.mp4"),
    poster: asset("/works/posters/centr-shtor.mp4.png")
  },
{
    id: "elisheba",
    title: "ELISHEBA",
    category: "Интернет‑магазины",
    description:
      "Дизайн и разработка интерфейса интернет-магазина косметики с каталогом, карточками товаров и адаптивной версткой.",
    stack: ["E-commerce", "Каталог", "Mobile First"],
    video: asset("/works/elisheba.mp4"),
    poster: asset("/works/posters/elisheba.mp4.png")
  },
{
    id: "clothes-custom",
    title: "Одежда на заказ",
    category: "Интернет‑магазины",
    description:
      "Коммерческий веб-проект: сайт заказа одежды с интерактивным конструктором принта для футболок.",
    stack: ["Каталог", "Конструктор", "UI"],
    video: asset("/works/clothes-custom.mp4"),
    poster: asset("/works/posters/clothes-custom.mp4.png")
  },
{
    id: "kislorod",
    title: "KISLOROD",
    category: "Лендинги",
    description:
      "Коммерческий веб-проект: промосайт KISLOROD для блогера-миллионника Максима Минкина. Адаптивная посадочная страница с собственным дизайном и акцентом на визуальную подачу медийного проекта.",
    stack: ["Landing", "Адаптив", "Наш дизайн"],
    video: asset("/works/kislorod.mp4"),
    poster: asset("/works/posters/kislorod.mp4.png")
  },
{
    id: "sib-lombard",
    title: "Сиб Ломбард",
    category: "Лендинги",
    description:
      "Коммерческий веб-проект: сайт ломбарда с адаптивной версткой и калькулятором предварительного расчёта залога.",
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
      "Коммерческий веб-проект: сайт сервиса наружного размещения объявлений с калькулятором расчёта стоимости услуг.",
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
      "Коммерческий веб-проект: сайт компании по сборке мебели и оборудования с описанием услуг и формой обращения.",
    stack: ["Landing", "Услуги", "Быстрый запуск"],
    video: asset("/works/master-sborki.mp4"),
    poster: asset("/works/posters/master-sborki.mp4.png")
  },
{
    id: "pobeda-cinema",
    title: "Кинотеатр",
    category: "Лендинги",
    description:
      "Коммерческий веб-проект: сайт кинотеатра с расписанием сеансов и сценарием онлайн-бронирования билетов.",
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
