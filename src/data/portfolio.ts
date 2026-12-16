export type PortfolioCategory =
  | "Все"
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
  "Продукты",
  "Лендинги",
  "Интернет‑магазины",
  "Админ‑панели",
  "Telegram‑боты"
];

export const portfolioItems: PortfolioItem[] = [
{
    id: "osk-ai",
    title: "OSK AI — Оскар",
    category: "Продукты",
    description:
      "Собственное приложение для macOS с AI-ассистентом Оскар. Подключает локальные модели через Ollama и облачные модели через OpenRouter. Есть режимы Ask, Agent, Plan и Auto, работа с проектами и файлами, терминалом, HTTP-запросами и локальными серверами. Агент может анализировать и изменять код, выполнять задачи в проекте и взаимодействовать с браузером через Playwright. Реализован голосовой интерфейс с распознаванием речи и озвучиванием ответов. Продукт уже запускается и выполняет рабочие задачи, но остаётся в активной разработке: отдельные интеграции, голосовые сценарии и установка требуют дополнительной проверки и полировки.",
    stack: ["macOS", "Tauri", "React", "Rust", "Ollama", "OpenRouter", "Playwright"],
    shots: [{ src: asset("/works/osk-ai-assistant.webp"), label: "Оскар — рабочее пространство" }]
  },
{
    id: "osk-studio",
    title: "OSK Studio",
    category: "Продукты",
    description:
      "Веб-студия, которую я основал и развиваю. Отвечаю за полный цикл проектов: переговоры, оценку, разработку, запуск и дальнейшую поддержку. В работе — сайты, веб-сервисы и автоматизация бизнес-процессов.",
    stack: ["React", "Next.js", "Delivery", "B2B"],
    href: "https://osk-studio.com"
  },
{
    id: "osk-platform",
    title: "Platform · Genesis · Control",
    category: "Продукты",
    description:
      "Внутренняя экосистема OSK Studio. Platform объединяет лиды, задачи, команду, скрипты и коммерческие предложения. Genesis превращает отраслевые шаблоны в готовые сайты и собирает проект для передачи клиенту. Control позволяет управлять контентом сайта уже на стороне клиента. Вместе эти инструменты связывают работу студии — от первого контакта до поддержки запущенного сайта.",
    stack: ["PHP", "Factory", "CMS", "VPS"],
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
    id: "osk-leads",
    title: "OSK Leads",
    category: "Продукты",
    description:
      "Инструмент для поиска и обработки потенциальных клиентов. Собирает компании из 2ГИС, Яндекс Карт и Telegram, помогает находить бизнесы без сайта, оценивает лиды с помощью AI и ведёт их по этапам работы. Дополнительный модуль автоматизирует отправку подготовленных сообщений в поддерживаемых каналах. Проект используется в рабочих процессах OSK Studio.",
    stack: ["Desktop", "Python", "2GIS", "Automation"],
    shots: [{ src: asset("/works/osk-leads.jpg"), label: "Воронка" }]
  },
{
    id: "osk-audio",
    title: "OSK AUDIO",
    category: "Продукты",
    description:
      "Приложение для macOS, которое помогает вести разговоры и холодные звонки с помощью настраиваемых аудиоблоков. Можно создавать профили под разные сценарии, назначать фразы на кнопки и запускать их глобальными сочетаниями клавиш, не переключаясь между окнами. Есть управление воспроизведением и собственными звуковыми фрагментами. Проект развивается: набор сценариев и интеграций постепенно расширяется.",
    stack: ["Desktop", "Tauri", "React", "macOS"],
    shots: [{ src: asset("/works/osk-audio.jpg"), label: "Саундборд" }]
  },
{
    id: "hr-crm",
    title: "HR CRM / Recruiting",
    category: "Админ‑панели",
    description:
      "CRM для рекрутинга на Django. Помогает вести кандидатов по этапам, хранить информацию о подборе, просматривать статистику и работать с данными из hh.ru через API. Backend построен на Django и PostgreSQL.",
    stack: ["Python", "Django", "PostgreSQL", "hh.ru"]
  },
{
    id: "llm-assistant",
    title: "LLM Real-time Assistant",
    category: "Продукты",
    description:
      "Экспериментальный desktop-помощник с обработкой контекста экрана и звука и передачей данных в LLM API для ответов в реальном времени. Прототип направления AI-инструментов; отдельные сценарии требуют дальнейшей проверки.",
    stack: ["Python", "LLM API", "Desktop", "Real-time"]
  },
{
    id: "tiktok-publisher",
    title: "TikTok Publisher",
    category: "Продукты",
    description:
      "Инструмент автоматизации публикаций: подготовка видео, очередь задач и управление загрузкой через браузерную автоматизацию на Python и Playwright. Проектный инструмент, не публичный сервис.",
    stack: ["Python", "Playwright", "Automation"]
  },
{
    id: "subscription-service",
    title: "Telegram-сервис подписки",
    category: "Продукты",
    description:
      "Telegram-бот с подписочной моделью: принимает оплату, управляет сроком доступа и автоматически выдаёт подключение. Backend на Python и FastAPI, PostgreSQL, webhooks, Docker и nginx.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "Telegram Bot API"],
    href: "https://t.me/mogged_vpn_bot"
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
