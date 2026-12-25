export type MetricItem = {
  value: string;
  label: string;
  note: string;
  accent: "cyan" | "pink";
};

export const metrics: MetricItem[] = [
  { value: "LLM", label: "AI-интеграции", note: "структурированные ответы и проверка данных", accent: "cyan" },
  { value: "API", label: "Автоматизация", note: "связь внешних сервисов и рабочих процессов", accent: "pink" },
  { value: "CRM", label: "Операционные инструменты", note: "лиды, статусы, задачи и документы", accent: "cyan" },
  { value: "Web", label: "Коммерческая веб-разработка", note: "каталоги, формы и бизнес-сайты", accent: "pink" }
];
