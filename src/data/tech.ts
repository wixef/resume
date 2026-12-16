export type TechItem = {
  name: string;
  accent: "cyan" | "pink";
  short: string;
  note: string;
};

export const tech: TechItem[] = [
  { name: "Ollama", accent: "cyan", short: "ollama", note: "Запуск и подключение локальных LLM" },
  { name: "OpenRouter", accent: "pink", short: "OR", note: "Интеграция облачных моделей через API" },
  { name: "Python", accent: "cyan", short: "py", note: "AI-интеграции, backend и автоматизация" },
  { name: "Playwright", accent: "pink", short: "pw", note: "Браузерные сценарии и автоматизация действий" },
  { name: "REST / Webhooks", accent: "cyan", short: "API", note: "Связь моделей, сервисов и бизнес-систем" },
  { name: "FastAPI", accent: "pink", short: "fa", note: "Асинхронные API и интеграционные сервисы" },
  { name: "PostgreSQL", accent: "cyan", short: "pg", note: "Хранение данных, схемы и миграции" },
  { name: "Docker", accent: "pink", short: "dk", note: "Контейнеризация и развёртывание сервисов" },
  { name: "Linux / VPS", accent: "cyan", short: "lnx", note: "Nginx, systemd, мониторинг и эксплуатация" },
  { name: "TypeScript", accent: "pink", short: "TS", note: "Типизированная логика и API" },
  { name: "React / Next.js", accent: "cyan", short: "⚛", note: "Интерфейсы AI-инструментов и веб-продуктов" },
  { name: "Node.js", accent: "pink", short: "node", note: "Серверная логика и интеграции" },
  { name: "Django", accent: "cyan", short: "dj", note: "CRM, админ-панели и бизнес-логика" },
  { name: "Telegram Bot API", accent: "pink", short: "TG", note: "Боты, платежи и автоматическая выдача доступа" },
  { name: "Git", accent: "cyan", short: "git", note: "Версионирование и командная работа" },
  { name: "Tailwind CSS", accent: "pink", short: "TW", note: "Адаптивные интерфейсы" },
  { name: "Figma", accent: "cyan", short: "F", note: "Проработка интерфейсов и UI-деталей" }
];
