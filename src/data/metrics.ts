export type MetricItem = {
  value: string;
  label: string;
  note: string;
  accent: "cyan" | "pink";
};

export const metrics: MetricItem[] = [
  { value: "100+", label: "проектов", note: "сайты, сервисы, CRM и внутренние инструменты", accent: "cyan" },
  { value: "4", label: "года практики", note: "разработка и запуск цифровых продуктов", accent: "pink" },
  { value: "LLM", label: "AI-интеграции", note: "локальные и облачные модели в приложениях", accent: "cyan" },
  { value: "0", label: "ручной выдачи", note: "оплата запускает автоматическую активацию доступа", accent: "pink" }
];
