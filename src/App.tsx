import { useEffect, useMemo, useRef, useState } from "react";
import { config } from "@/config";
import { portfolioItems, type PortfolioItem } from "@/data/portfolio";

const selectedIds = ["osk-ai", "osk-ai-logistics", "osk-ai-code-reviewer", "osk-leads", "osk-ai-support", "osk-ai-documents"];
const categories = [
  { id: "selected", label: "Избранные", match: (p: PortfolioItem) => selectedIds.includes(p.id) },
  { id: "ai", label: "AI и LLM", match: (p: PortfolioItem) => ["AI & LLM", "AI & автоматизация"].includes(p.category) },
  { id: "automation", label: "Автоматизация", match: (p: PortfolioItem) => p.category === "Автоматизация" },
  { id: "product", label: "Продукты", match: (p: PortfolioItem) => p.category === "Продукты" },
  { id: "web", label: "Веб-проекты", match: (p: PortfolioItem) => ["Лендинги", "Интернет‑магазины", "Админ‑панели", "Telegram‑боты"].includes(p.category) },
  { id: "all", label: "Все", match: (_p: PortfolioItem) => true }
];

const highlights: Record<string, {label: string; tone?: "good" | "team" | "neutral"}> = {
  "osk-ai": {label:"Рабочий продукт · активная разработка",tone:"good"},
  "osk-ai-logistics": {label:"14 автотестов · живой AI",tone:"good"},
  "osk-ai-code-reviewer": {label:"16 автотестов · живой AI",tone:"good"},
  "osk-leads": {label:"Внутренний инструмент студии",tone:"good"},
  "osk-ai-support": {label:"19 автотестов · командный кейс",tone:"team"},
  "osk-ai-documents": {label:"Локальный прототип · командный кейс",tone:"team"},
  "llm-assistant": {label:"Экспериментальный прототип",tone:"neutral"},
};

const cardSummaries: Record<string, string> = {
  "osk-ai": "AI-ассистент для macOS: агентные режимы, контекст проекта, работа с файлами и терминалом, локальные и облачные модели.",
  "osk-ai-logistics": "Из сообщения о перевозке в проверенный расчёт маршрута, тарифа и КП. Модель извлекает данные, стоимость рассчитывается по правилам.",
  "osk-ai-code-reviewer": "Ревью изменений с точными цитатами из diff, независимыми результатами тестов и решением инженера.",
  "osk-leads": "Сбор компаний из внешних источников, AI-оценка потенциальных клиентов и автоматизация обработки лидов.",
  "osk-ai-support": "База знаний, классификация обращений, черновик ответа, ручное подтверждение и эскалация.",
  "osk-ai-documents": "Извлечение полей из счетов и накладных, сверка сумм, ручная проверка и CSV.",
  "osk-platform": "Операционная система студии: CRM, задачи, коммерческие предложения, шаблоны и управление контентом.",
  "llm-assistant": "Экспериментальный мультимодальный ассистент с контекстом экрана и звука для LLM API.",
  "osk-audio": "Голосовые и аудиосценарии для операторов: фразы и глобальные горячие клавиши в macOS."
};

const skillGroups = [
  {title:"Прикладной AI", description:"Интеграции моделей, агентские сценарии, извлечение и валидация данных.", skills:["OpenRouter", "Ollama", "LLM API", "AI-агенты", "Human-in-the-loop"]},
  {title:"Backend и интеграции", description:"API, хранилища, очереди, платежи и бизнес-процессы.", skills:["Python", "FastAPI", "Django", "Node.js", "PostgreSQL", "REST", "Webhooks", "Telegram Bot API"]},
  {title:"Автоматизация и эксплуатация", description:"Браузерные сценарии, тестирование, деплой и сопровождение.", skills:["Playwright", "Git / GitHub", "Docker", "Linux / VPS", "Nginx"]},
  {title:"Интерфейсы", description:"Рабочие пространства, CRM и доступные веб-интерфейсы.", skills:["TypeScript", "React", "Next.js", "Tailwind CSS", "Figma"]}
];

function labelOf(p: PortfolioItem) {
  if (["AI & LLM", "AI & автоматизация"].includes(p.category)) return "Прикладной AI";
  if (p.category === "Интернет‑магазины") return "E-commerce";
  return p.category === "Лендинги" ? "Веб-проект" : p.category;
}

function External({href, children, className = "inline-link"}: {href: string; children: React.ReactNode; className?: string}) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

function ProjectCard({item, onOpen}: {item: PortfolioItem; onOpen: () => void}) {
  const shot = item.shots?.[0];
  const preview = shot?.src || item.poster;
  const flag = highlights[item.id];
  const isTeam = item.id === "osk-ai-support" || item.id === "osk-ai-documents";
  return <article id={item.id} className="project-card">
    <div className="project-card-heading">
      <span className="project-kicker">{labelOf(item)}{isTeam && <span className="team-dot"> · Командный</span>}</span>
      <h3>{item.title}</h3>
    </div>
    {(preview || item.video) ? <button className="project-media" onClick={onOpen} type="button" aria-label={`Подробнее о проекте ${item.title}`}>
      {preview ? <img src={preview} alt={shot ? `${item.title}: ${shot.label}` : `Кадр проекта ${item.title}`} loading="lazy" decoding="async"/> : <span className="media-placeholder">Видео работы</span>}
      {item.video && <span className="play-badge" aria-hidden="true">▶</span>}
      <span className="media-open">Смотреть {item.video ? "видео" : "интерфейс"} ↗</span>
    </button> : item.caseStudy?.diagram ? <button className="project-diagram" type="button" onClick={onOpen} aria-label={`Подробнее о проекте ${item.title}`}>
      <img src={item.caseStudy.icon} width="48" height="48" alt="" />
      <div><strong>Обработка документов</strong><span>Загрузка → сверка → экспорт</span></div>
    </button> : null}
    <div className="project-content">
      {flag && <span className={`project-status ${flag.tone || "neutral"}`}><span aria-hidden="true" className="status-dot"/>{flag.label}</span>}
      <p className="project-description">{cardSummaries[item.id] || item.description}</p>
      <div className="tag-list" aria-label="Технологии">{item.stack.slice(0,4).map(s=><span className="tag" key={s}>{s}</span>)}</div>
      <div className="project-actions">
        <button type="button" className="button button-small" onClick={onOpen}>Подробнее <span aria-hidden="true">→</span></button>
        {item.links?.[0] && <External href={item.links[0].href} className="text-action">{item.links[0].href.includes("github.com/") ? "GitHub" : "Открыть проект"}</External>}
        {!item.links?.length && item.href && <External href={item.href} className="text-action">Открыть проект</External>}
      </div>
    </div>
  </article>
}

function ProjectDetails({item, onClose}: {item: PortfolioItem; onClose: () => void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const shot = item.shots?.[selected];
  const info = item.caseStudy;
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);
  return <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title" onCancel={onClose} onClose={onClose} onClick={e=>{ if(e.target === e.currentTarget) e.currentTarget.close(); }}>
    <div className="dialog-inner">
      <div className="dialog-head">
        <div><span className="eyebrow">{info?.role || labelOf(item)}</span><h2 id="case-title">{item.title}</h2></div>
        <button type="button" className="icon-button" onClick={()=>dialog.current?.close()} aria-label="Закрыть проект">×</button>
      </div>
      {item.video && <video className="detail-video" controls preload="none" playsInline poster={item.poster} src={item.video}/>}
      {shot && <figure className="detail-media"><a href={shot.src} target="_blank" rel="noreferrer" aria-label="Открыть изображение в полном размере"><img src={shot.src} alt={`${item.title}: ${shot.label}`} className={selected>0 && item.caseStudy ? "mobile-shot" : ""}/></a><figcaption>{shot.label} <span>· нажмите для полного размера</span></figcaption></figure>}
      {item.shots && item.shots.length>1 && <div className="gallery-tabs" aria-label="Скриншоты проекта">{item.shots.map((s,i)=><button type="button" key={s.src} className={`filter-button ${selected===i ? "active" : ""}`} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{s.label}</button>)}</div>}
      <p className="detail-description">{item.description}</p>
      {info && <>
        <div className="detail-section"><h3>Как работает</h3><ol className="workflow">{info.workflow.map((s,i)=><li key={s}><span>{String(i+1).padStart(2,"0")}</span>{s}</li>)}</ol></div>
        <div className="detail-section"><h3>Инженерный подход</h3><ul className="bullet-list">{info.engineering.map(s=><li key={s}>{s}</li>)}</ul></div>
        <div className="evidence"><h3>{info.validationTitle || "Результат проверки"}</h3><p>{info.validation}</p></div>
        <p className="detail-note">{info.availability}</p>
        <p className="detail-note">{info.contribution || "Мой вклад: требования, разработка и приёмка с AI-инструментами."}</p>
      </>}
      <div className="tag-list detail-tags">{item.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div>
      <div className="detail-links">{item.links?.map((link,i)=><External key={link.href} href={link.href} className={i===0?"button button-primary":"button"}>{link.label.replace(/\s*→$/, "")}</External>)}{item.href && <External href={item.href} className="button button-primary">{item.href.includes("t.me/")?"Открыть бота":"Открыть сайт"}</External>}</div>
    </div>
  </dialog>
}

export default function App() {
  const [category, setCategory] = useState("selected");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<PortfolioItem | null>(null);
  const [copied, setCopied] = useState(false);
  const ordered = useMemo(()=>[...portfolioItems].sort((a,b)=>{const ia=selectedIds.indexOf(a.id),ib=selectedIds.indexOf(b.id);return (ia<0?100:ia)-(ib<0?100:ib)}),[]);
  const counts = useMemo(()=>Object.fromEntries(categories.map(c=>[c.id,ordered.filter(c.match).length])),[ordered]);
  const filtered = useMemo(()=>{const cat=categories.find(c=>c.id===category) || categories[0];const q=query.trim().toLocaleLowerCase("ru");return ordered.filter(p=>cat.match(p)&&(!q||[p.title,p.description,p.category,...p.stack].join(" ").toLocaleLowerCase("ru").includes(q)))},[category,query,ordered]);
  const selectCategory = (id: string) => {setCategory(id);setQuery("");};
  useEffect(()=>{
    const target=window.location.hash.slice(1);
    if(target && ordered.some(p=>p.id===target)) {
      setCategory("all");
      window.setTimeout(()=>document.getElementById(target)?.scrollIntoView(),100);
    }
  },[ordered]);
  const copyEmail = async()=>{try{await navigator.clipboard.writeText(config.links.email);setCopied(true);window.setTimeout(()=>setCopied(false),2400)}catch{setCopied(false)}};
  return <div className="resume-site">
    <a className="skip-link" href="#portfolio">Перейти к кейсам</a>
    <header className="site-header"><div className="container header-inner"><a href="#hero" className="brand"><span className="monogram" aria-hidden="true">ОМ</span><span>Олег Милютин</span></a><nav aria-label="Основная навигация"><a href="#portfolio">Кейсы</a><a href="#experience">Опыт</a><a href="#tech">Стек</a><a href="#contacts">Контакты</a></nav><External href={config.links.telegram} className="header-contact">Связаться</External></div></header>
    <main id="main">
      <section id="hero" className="hero container">
        <div className="hero-copy">
          <span className="eyebrow availability"><span aria-hidden="true" className="availability-dot"/> Открыт к удалённой работе</span>
          <h1>Олег Милютин<span>AI Automation Engineer</span></h1>
          <p className="hero-description">Создаю прикладные AI-системы и автоматизацию бизнес-процессов: от интеграции LLM и API до работающего интерфейса, тестирования и запуска.</p>
          <div className="hero-actions"><a href="#portfolio" className="button button-primary">Смотреть кейсы <span aria-hidden="true">↓</span></a><External href={config.links.telegram} className="button">Telegram</External><External href={config.links.github} className="button">GitHub</External></div>
        </div>
        <aside className="profile-panel" aria-label="Краткий профиль"><div className="profile-heading"><span className="profile-mark">OSK</span><div><strong>Основатель OSK Studio</strong><span>Applied AI · интеграции · автоматизация</span></div></div><div className="profile-metrics"><div><strong>4 года</strong><span>практики разработки</span></div><div><strong>100+</strong><span>цифровых проектов, включая веб</span></div></div><div className="profile-focus"><strong>Фокус</strong><p>AI-ассистенты, human-in-the-loop, автоматизация операций, backend и интеграции.</p></div><External href={config.links.oskStudio}>OSK Studio</External></aside>
      </section>
      <section id="portfolio" className="container page-section portfolio-section">
        <div className="section-heading"><div><span className="eyebrow">Портфолио</span><h2>Проекты и инженерные кейсы</h2><p>Прикладные AI-продукты, бизнес-автоматизация и коммерческие веб-проекты.</p></div><span className="section-count">{portfolioItems.length} работ</span></div>
        <div className="portfolio-filter"><div className="category-filter" role="group" aria-label="Категории портфолио">{categories.map(c=><button type="button" className={`filter-button ${category===c.id?"active":""}`} key={c.id} onClick={()=>selectCategory(c.id)} aria-pressed={category===c.id}>{c.label}<span>{counts[c.id]}</span></button>)}</div><label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="Поиск проектов" type="search" value={query} onChange={e=>{ if(category==="selected" && e.currentTarget.value.trim()) setCategory("all"); setQuery(e.currentTarget.value); }} placeholder="Поиск по проектам"/></label></div>
        <div className="results-heading"><span role="status" aria-live="polite">Показано {filtered.length} из {portfolioItems.length}</span>{category!=="all" && <button className="text-action" onClick={()=>selectCategory("all")} type="button">Все работы →</button>}</div>
        {filtered.length ? <div className="project-grid">{filtered.map(p=><ProjectCard key={p.id} item={p} onOpen={()=>setActive(p)}/>)}</div> : <div className="empty-results"><h3>Ничего не найдено</h3><p>Попробуйте другой запрос или посмотрите все проекты.</p><button className="button" type="button" onClick={()=>selectCategory("all")}>Все работы</button></div>}
      </section>
      <section id="experience" className="container page-section"><div className="section-heading"><div><span className="eyebrow">Опыт</span><h2>От задачи до работающего продукта</h2></div></div><div className="experience-card"><div><span className="eyebrow">OSK Studio</span><h3>Основатель · разработчик цифровых продуктов</h3><p className="muted">Предпринимательский и инженерный опыт</p></div><div><p>Развиваю собственные AI-инструменты и автоматизацию для бизнеса. Работаю с требованиями, проектирую интерфейсы и backend, интегрирую сервисы и проверяю результат на практических сценариях.</p><ul className="bullet-list"><li>OSK AI: LLM-ассистент для macOS, режимы Ask, Agent, Plan и Auto.</li><li>OSK Leads и Platform: обработка лидов, CRM и операционные процессы.</li><li>Совместные кейсы OSK: логистика, анализ кода, поддержка и обработка документов.</li></ul></div></div></section>
      <section id="tech" className="container page-section"><div className="section-heading"><div><span className="eyebrow">Стек</span><h2>Инструменты реализации</h2><p>Использую технологии под задачи интеграции, автоматизации, проверки и эксплуатации.</p></div></div><div className="skills-grid">{skillGroups.map(g=><article className="skill-card" key={g.title}><h3>{g.title}</h3><p>{g.description}</p><div className="tag-list">{g.skills.map(s=><span className="tag" key={s}>{s}</span>)}</div></article>)}</div></section>
      <section id="contacts" className="container page-section contact-section"><div className="contact-card"><div><span className="eyebrow">Контакты</span><h2>Обсудим рабочие задачи</h2><p>Ищу позицию AI Automation Engineer / Applied AI Engineer. Открыт к удалённой работе и международным возможностям.</p></div><div className="contact-links"><External href={config.links.telegram} className="button button-primary">Telegram {config.links.telegramHandle}</External><External href={config.links.github} className="button">GitHub / wixef</External><div className="email-row"><a className="inline-link" href={`mailto:${config.links.email}`}>{config.links.email}</a><button type="button" className="button button-small" onClick={copyEmail}>{copied?"Скопировано":"Копировать"}</button></div><span className="sr-only" role="status">{copied?"Email скопирован":""}</span></div></div></section>
    </main>
    <footer className="container footer"><span>Олег Милютин · AI Automation Engineer</span><a className="inline-link" href="#hero">Наверх ↑</a></footer>
    {active && <ProjectDetails key={active.id} item={active} onClose={()=>setActive(null)}/>}
  </div>
}
