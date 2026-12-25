export type TechItem = {
  name: string;
  accent: "cyan" | "pink";
  short: string;
  note: string;
};

export const tech: TechItem[] = [
  { name: "Node.js / TypeScript", accent: "cyan", short: "TS", note: "Серверная логика, обработка данных и интеграции" },
  { name: "Python / FastAPI", accent: "pink", short: "py", note: "API, сервисы и автоматизация" },
  { name: "OpenRouter / Ollama", accent: "cyan", short: "LLM", note: "Интеграции облачных и локальных моделей" },
  { name: "REST / Webhooks", accent: "pink", short: "API", note: "Связь внешних сервисов и рабочих процессов" },
  { name: "PostgreSQL", accent: "cyan", short: "pg", note: "Структура и хранение данных" },
  { name: "Playwright", accent: "pink", short: "pw", note: "Автоматизация браузерных сценариев" },
  { name: "React", accent: "cyan", short: "UI", note: "Интерфейсы прикладных инструментов" },
  { name: "Docker", accent: "pink", short: "dk", note: "Контейнеризация и развёртывание сервисов" }
];
