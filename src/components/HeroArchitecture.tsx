import type { ReactNode } from "react";

function FlowIcon({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}

export default function HeroArchitecture() {
  return (
    <figure className="ai-architecture" aria-label="Схема прикладной AI-системы: контекст и источники, модели и агент, инструменты и ручная проверка">
      <figcaption className="ai-architecture-title">
        <span><span className="ai-architecture-mark">OSK</span><strong>Applied AI</strong></span>
        <small>System map</small>
      </figcaption>
      <div className="ai-architecture-inner">
        <div className="ai-architecture-label">01 / Контекст и источники</div>
        <div className="ai-architecture-pair">
          <div className="ai-architecture-node"><FlowIcon><path d="M5 3.5h9l5 5V20H5zM14 3.5V9h5M8.5 13h7M8.5 16.5h5"/></FlowIcon><span><strong>Файлы и код</strong><small>PDF · проекты</small></span></div>
          <div className="ai-architecture-node"><FlowIcon><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></FlowIcon><span><strong>Данные</strong><small>API · базы</small></span></div>
        </div>
        <div className="ai-architecture-merge" aria-hidden="true"><i/><b/></div>
        <div className="ai-architecture-core">
          <div className="ai-architecture-core-top"><div className="ai-architecture-core-icon"><svg viewBox="0 0 48 48" width="39" height="39" fill="none" aria-hidden="true"><path d="M24 7 41 37H7z" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round"/><circle cx="24" cy="22" r="3" fill="currentColor"/><path d="M24 25v6M18 34l6-3 6 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></div><div><span className="ai-architecture-label">02 / Оркестрация</span><strong>LLM + Agent</strong><small>Контекст · план · инструменты</small></div></div>
          <div className="ai-architecture-chips"><span>OpenRouter</span><span>Ollama</span><span>Agent workflows</span></div>
        </div>
        <div className="ai-architecture-merge reverse" aria-hidden="true"><i/><b/></div>
        <div className="ai-architecture-label">03 / Управляемые действия</div>
        <div className="ai-architecture-pair">
          <div className="ai-architecture-node"><FlowIcon><path d="m9 6-6 6 6 6m6-12 6 6-6 6M13.5 4 10.5 20"/></FlowIcon><span><strong>Инструменты</strong><small>Playwright · REST</small></span></div>
          <div className="ai-architecture-node"><FlowIcon><path d="M5 12h14M12 5v14M4 5h4M16 19h4"/><circle cx="12" cy="12" r="8"/></FlowIcon><span><strong>Интеграции</strong><small>Backend · CRM</small></span></div>
        </div>
        <div className="ai-architecture-review"><FlowIcon><path d="M12 3 4.5 6v6c0 4 3.5 7 7.5 9 4-2 7.5-5 7.5-9V6zM8.5 12l2.4 2.4 4.6-4.8"/></FlowIcon><span>Проверка результата <b>· Human-in-the-loop</b></span></div>
      </div>
      <div className="ai-architecture-footer">Типовой принцип AI-автоматизации <span>01 — 03</span></div>
    </figure>
  );
}
