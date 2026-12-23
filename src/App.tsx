import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import BackgroundGrid from "@/components/BackgroundGrid";
import CustomCursor from "@/components/CustomCursor";
import NeonLoader from "@/components/NeonLoader";
import NavBar from "@/components/NavBar";
import Section from "@/components/Section";
import Counter from "@/components/Counter";
import HeroArchitecture from "@/components/HeroArchitecture";
import TechGrid from "@/components/TechGrid";
import FeaturedCaseCard from "@/components/FeaturedCaseCard";
import PortfolioCard from "@/components/PortfolioCard";
import PortfolioViewer from "@/components/PortfolioViewer";
import SubscriptionScenario from "@/components/SubscriptionScenario";
import MetricsGrid from "@/components/MetricsGrid";
import Toast from "@/components/Toast";
import { config } from "@/config";
import { metrics } from "@/data/metrics";
import { portfolioItems, portfolioCategories, type PortfolioCategory } from "@/data/portfolio";
import { tech } from "@/data/tech";

// Recruiter-first: visual, technically substantial AI and automation projects first.
// Works without actual screenshots or video always remain at the end.
const projectPriority = [
  "osk-ai", "osk-ai-code-reviewer", "osk-ai-logistics", "osk-ai-documents", "osk-leads", "osk-platform", "osk-ai-support", "osk-audio",
  "clothes-custom", "centr-shtor", "elisheba", "pobeda-cinema", "billposter", "sib-lombard", "kislorod", "master-sborki", "portfolio-site",
  "subscription-service", "hr-crm", "tiktok-publisher", "llm-assistant", "osk-studio"
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top: y, behavior: "smooth" });
}

function isGitHubPagesHost() {
  if (typeof window === "undefined") return false;
  return window.location.hostname.endsWith(".github.io");
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<{ title: string; text?: string } | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(t);
  }, []);

  // The fragment can be resolved before React has rendered the target.
  // Position the initial link after the loader and first layout are ready.
  useEffect(() => {
    if (loading || !window.location.hash) return;
    let id: string;
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    const frame = window.requestAnimationFrame(() => {
      const header = document.querySelector(".glass-header");
      const offset = (header?.getBoundingClientRect().bottom ?? 76) + 12;
      window.scrollTo({
        top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset),
        behavior: "auto"
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [loading]);

  const [category, setCategory] = useState<PortfolioCategory>("Все");
  const ordered = useMemo(() => [...portfolioItems].sort((a, b) => {
    const hasMedia = (item: typeof a) => Boolean(item.video || item.image || item.shots?.length);
    const mediaOrder = Number(hasMedia(b)) - Number(hasMedia(a));
    const rank = (id: string) => { const i = projectPriority.indexOf(id); return i < 0 ? projectPriority.length : i; };
    return mediaOrder || rank(a.id) - rank(b.id);
  }), []);
  const availableCategories = useMemo(() => portfolioCategories.filter(c => c === "Все" || ordered.some(p => p.category === c)), [ordered]);
  const filtered = useMemo(() => category === "Все" ? ordered : ordered.filter(p => p.category === category), [category, ordered]);

  return (
    <div className="min-h-screen">
      <BackgroundGrid />
      <CustomCursor />
      <NeonLoader show={loading} />
      <NavBar />

      <main className="overflow-x-hidden">
        {/* HERO */}
        <section
          id="hero"
          className="w-full px-3 pb-6 pt-20 md:px-8 md:pb-10 md:pt-28 xl:px-14"
        >
          <div
            className="hero-shell flex w-full flex-col justify-start px-4 py-7 md:px-8 md:py-12 xl:px-10"
            style={{ minHeight: "calc(100svh - 5.25rem)" }}
          >
          <div className="grid items-start gap-8 xl:grid-cols-[1.2fr_0.8fr] xl:gap-12">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="glass-pill inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full px-3 py-2 text-xs text-white/70 sm:px-4 sm:text-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-neonCyan shadow-[0_0_20px_rgba(235,235,235,0.75)]" />
                <span className="font-display tracking-wide">AI Automation / Applied AI</span>
                <span className="text-white/35">/</span>
                <span className="text-white/55">Основатель OSK Studio · удалёнка</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-tight text-white md:mt-7 md:text-7xl">
                <span
                  className="glitch glitch-static"
                  data-text="Олег. AI Automation Engineer."
                >
                  Олег. AI Automation Engineer.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:mt-5 md:text-xl">
                Проектирую и собираю AI-инструменты и автоматизацию бизнес-процессов: интегрирую LLM в приложения, связываю модели с API и рабочими сценариями, создаю AI-ассистентов и browser-автоматизацию.
                <span className="text-white/60">
                  {" "}Практика — собственные AI-продукты, AI-оценка лидов и автоматизация реальных операций. 100+ проектов, 4 года разработки и запуска цифровых продуктов.
                </span>
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="glass-panel rounded-[24px] px-4 py-3 md:rounded-[28px] md:px-5 md:py-4">
                  <div className="text-sm text-white/50">Специализация</div>
                  <div className="mt-2 min-h-[2.5rem] font-display text-base tracking-tight text-white/90 md:min-h-[3rem] md:text-xl">
                    AI-автоматизация
                  </div>
                </div>

                <div className="glass-panel rounded-[24px] px-4 py-3 md:rounded-[28px] md:px-5 md:py-4">
                  <div className="text-sm text-white/50">Проектов</div>
                  <div className="mt-2 font-display text-xl text-white/90 md:text-3xl">
                    <Counter to={100} suffix="+" />
                  </div>
                </div>

                <div className="glass-panel rounded-[24px] px-4 py-3 md:rounded-[28px] md:px-5 md:py-4">
                  <div className="text-sm text-white/50">Опыт</div>
                  <div className="mt-2 font-display text-xl text-white/90 md:text-3xl">
                    <Counter to={4} suffix=" года" />
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => scrollToId("portfolio")}
                  className="glass-pill rounded-3xl px-6 py-3.5 text-base text-white/85 transition hover:bg-white/10"
                >
                  Портфолио
                </button>
                <a
                  href={config.links.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill rounded-3xl px-6 py-3.5 text-base text-white/85 transition hover:bg-white/10"
                >
                  Telegram
                </a>
                <a
                  href={config.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill rounded-3xl px-6 py-3.5 text-base text-white/85 transition hover:bg-white/10"
                >
                  GitHub
                </a>
                <button
                  type="button"
                  onClick={() => scrollToId("contacts")}
                  className="glass-pill rounded-3xl px-6 py-3.5 text-base text-white/75 transition hover:bg-white/10"
                >
                  Написать
                </button>
              </div>

              <div className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-xl">
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <span className="text-white/85">LLM-ассистенты</span>
                  <span className="text-white/35">/</span>
                  <span className="text-white/85">AI-интеграции</span>
                  <span className="text-white/35">/</span>
                  <span className="text-white/85">Бизнес-автоматизация</span>
                  <span className="text-white/35">/</span>
                  <span className="text-white/85">API и инструменты</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.02 }}
              className="pointer-events-none order-last mx-auto hidden w-full max-w-[180px] justify-center sm:pointer-events-auto sm:flex sm:max-w-[400px] md:max-w-[445px] xl:order-none"
            >
              <HeroArchitecture />
            </motion.div>
          </div>
          </div>
        </section>

        {/* METRICS */}
        <Section
          id="metrics"
          title="Опыт в цифрах"
          subtitle="Практический опыт создания и запуска продуктов. Отдельный фокус — прикладной AI, LLM-интеграции и автоматизация процессов."
          variant="section-metrics"
        >
          <MetricsGrid items={metrics} />
        </Section>

        {/* ABOUT */}
        <Section id="about" title="Обо мне" variant="section-about">
          <div className="glass-panel relative rounded-[32px] p-8 md:p-10 transition hover:shadow-neon">
            <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-neonCyan/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-neonPink/10 blur-2xl" />

            <div className="relative grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,248px)] md:gap-9 xl:grid-cols-[minmax(0,1fr)_minmax(0,310px)]">
              <div className="order-2 max-w-4xl text-lg leading-relaxed text-white/75 lg:order-1 md:text-xl">
              Мой профессиональный фокус — прикладной AI и автоматизация: интеграция готовых LLM-моделей, проектирование AI-ассистентов и подключение моделей к реальным рабочим процессам. В OSK AI я создаю desktop-ассистента с локальными и облачными моделями, контекстом проекта и инструментами для выполнения задач. В OSK Leads использую AI-оценку потенциальных клиентов и автоматизацию их обработки. Также разрабатывал realtime-прототип с контекстом экрана и звука, браузерную автоматизацию и внутренние системы для бизнеса.
              <br />
              <br />
              Моя специализация — не обучение фундаментальных моделей с нуля, а их практическое применение: спроектировать сценарий, связать LLM с API и данными, собрать интерфейс и backend, протестировать, внедрить и поддерживать решение. Ищу удалённую позицию AI Automation Engineer / Applied AI Engineer, где смогу создавать полезные AI-системы и автоматизации.
              </div>
              <figure className="order-1 mx-auto w-full max-w-[228px] sm:max-w-[270px] lg:order-2 lg:max-w-none">
                <div className="overflow-hidden rounded-[24px] border border-white/15 bg-white/5 shadow-[0_16px_40px_rgba(0,0,0,0.28)]">
                  <img
                    src={`${import.meta.env.BASE_URL}portrait.webp`}
                    alt="Олег за ноутбуком"
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Section>

        {/* PORTFOLIO */}
        <Section
          id="portfolio"
          title="Портфолио"
          subtitle="Сначала — собственные AI-продукты, совместные инженерные кейсы OSK, LLM-интеграции и автоматизация. Далее — CRM, сервисы и коммерческие проекты."
          variant="section-portfolio"
        >
          <div role="group" aria-label="Категории портфолио" className="mb-6 flex flex-wrap items-center gap-2 md:mb-8 md:gap-3">
            {availableCategories.map(c => {
              const count = c === "Все" ? ordered.length : ordered.filter(p => p.category === c).length;
              return <button key={c} type="button" aria-pressed={category === c} onClick={() => {setCategory(c); setViewerIndex(null);}} className={`glass-pill min-h-11 rounded-2xl border px-3 py-2 text-sm transition hover:bg-white/10 md:px-4 md:text-base ${category === c ? "border-neonCyan/50 bg-neonCyan/10 text-neonCyan" : "border-white/10 text-white/75"}`}>
                {c} <span className="ml-1 text-xs text-white/55">{count}</span>
              </button>;
            })}
          </div>
          <div className="grid gap-6">
            {filtered.map((it, itemIndex) => (
              it.caseStudy ? <FeaturedCaseCard key={it.id} item={it} /> : <PortfolioCard
                key={it.id}
                item={it}
                index={itemIndex}
                onOpen={() => setViewerIndex(itemIndex)}
              />
            ))}
          </div>

          <PortfolioViewer
            items={filtered}
            index={viewerIndex}
            onClose={() => setViewerIndex(null)}
            onChange={setViewerIndex}
          />
        </Section>

        {/* WHAT I DO */}
        <Section
          id="do"
          title="AI и автоматизация"
          subtitle="Прикладные задачи, которые уже решал в собственных продуктах и рабочих процессах."
          variant="section-do"
        >
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="glass-panel relative rounded-[32px] p-8 transition hover:shadow-neon">
              <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-neonPink/8 blur-2xl" />
              <div className="relative">
                <div className="font-display text-2xl font-semibold text-white/90 md:text-3xl">
                  LLM и AI-ассистенты
                </div>
                <ul className="mt-4 grid gap-3 text-lg text-white/70">
                  <li>Подключение локальных моделей через Ollama и облачных моделей через OpenRouter.</li>
                  <li>AI-ассистент с режимами Ask, Agent, Plan и Auto, работой с файлами, проектами, терминалом и HTTP.</li>
                  <li>Голосовой интерфейс: распознавание речи и озвучивание ответов.</li>
                  <li>Отдельный realtime-прототип с передачей контекста экрана и звука в LLM API.</li>
                </ul>
              </div>
            </div>

            <div className="glass-panel relative rounded-[32px] p-8 transition hover:shadow-neon">
              <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-neonCyan/8 blur-2xl" />
              <div className="relative">
                <div className="font-display text-2xl font-semibold text-white/90 md:text-3xl">
                  Автоматизация операций
                </div>
                <ul className="mt-4 grid gap-3 text-lg text-white/70">
                  <li>OSK Leads: сбор компаний, AI-оценка потенциальных клиентов и ведение лидов по этапам.</li>
                  <li>Playwright: автоматизация браузерных действий и повторяющихся операций.</li>
                  <li>TikTok Publisher: подготовка видео, очередь задач и автоматизация публикаций.</li>
                  <li>Внутренние инструменты OSK объединяют лиды, задачи, команду, предложения и производство сайтов.</li>
                </ul>
              </div>
            </div>

            <div className="glass-panel relative rounded-[32px] p-8 transition hover:shadow-neon">
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-neonPink/8 blur-2xl" />
              <div className="relative">
                <div className="font-display text-2xl font-semibold text-white/90 md:text-3xl">
                  Интеграции и внедрение
                </div>
                <ul className="mt-4 grid gap-3 text-lg text-white/70">
                  <li>Связка сервисов через API, webhooks и базы данных.</li>
                  <li>Сценарий оплаты и автоматической выдачи доступа в Telegram-сервисе.</li>
                  <li>CRM и внутренние инструменты для рекрутинга и операционных процессов.</li>
                  <li>Довожу решения до использования: тестирование, деплой, мониторинг и поддержка.</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* PET */}
        <Section
          id="pet"
          title="Автоматизация оплаты и доступа"
          subtitle="Интерактивный сценарий подписочного сервиса: оплата запускает обработку заказа и автоматическую выдачу доступа."
          variant="section-pet"
        >
          <SubscriptionScenario />
        </Section>

        {/* TECH */}
        <Section
          id="tech"
          title="Инструменты реализации"
          subtitle="Подбираю инструменты под AI-задачу, интеграции и требования к эксплуатации. Стек — средство собрать надёжное решение, а не самоцель."
          variant="section-tech"
        >
          <TechGrid items={tech} />
        </Section>

        {/* CONTACTS */}
        <Section
          id="contacts"
          title="Контакты"
          subtitle="Обсудить AI-автоматизацию, LLM-интеграцию или разработку внутреннего инструмента можно напрямую в Telegram или по email."
          variant="section-contacts"
        >
          <div className="grid items-start gap-4 md:grid-cols-2">
            <div className="grid gap-4">
              {[
                {
                  title: "Telegram",
                  value: config.links.telegramHandle,
                  action: "Открыть",
                  href: config.links.telegram,
                  accent: "cyan"
                },
                {
                  title: "GitHub",
                  value: "github.com/wixef",
                  action: "Открыть",
                  href: config.links.github,
                  accent: "pink"
                },
                {
                  title: "Email",
                  value: config.links.email,
                  action: "Скопировать",
                  onClick: async () => {
                    try {
                      await navigator.clipboard.writeText(config.links.email);
                      setToast({
                        title: "Email скопирован",
                        text: config.links.email
                      });
                    } catch {
                      setToast({
                        title: "Не удалось скопировать",
                        text: "Откройте сайт через http(s) (dev/preview) или скопируйте вручную."
                      });
                    }
                  },
                  accent: "cyan"
                }
              ].map((c) => (
                <div key={c.title} className="glass-panel relative rounded-[24px] p-5 transition hover:shadow-neon md:rounded-[32px] md:p-8">
                  <div
                    className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full blur-2xl"
                    style={{
                      background:
                        c.accent === "cyan"
                          ? "rgba(235,235,235,0.10)"
                          : "rgba(188,188,188,0.10)"
                    }}
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm text-white/55">{c.title}</div>
                      <div className="mt-2 break-all font-display text-lg font-semibold text-white/90 md:text-2xl">
                        {c.value}
                      </div>
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        className="glass-pill rounded-2xl px-4 py-3 text-xs text-white/80 hover:bg-white/10 md:text-sm"
                      >
                        {c.action} →
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="glass-pill rounded-2xl px-4 py-3 text-xs text-white/80 hover:bg-white/10 md:text-sm"
                        onClick={c.onClick}
                      >
                        {c.action}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-panel relative rounded-[24px] p-5 md:rounded-[32px] md:p-8 md:pb-10">
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-neonPink/10 blur-2xl" />
              <div className="relative">
                <div className="font-display text-xl font-semibold text-white/90 md:text-3xl">
                  Форма обратной связи
                </div>
                <form
                  className="mt-5 grid gap-4 pb-2 md:mt-6"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const fd = new FormData(form);
                    const name = String(fd.get("name") ?? "").trim();
                    const message = String(fd.get("message") ?? "").trim();

                    if (!message) {
                      setToast({
                        title: "Добавь сообщение",
                        text: "Нужно заполнить поле с текстом."
                      });
                      return;
                    }

                    if (isGitHubPagesHost()) {
                      void navigator.clipboard
                        .writeText(`Имя: ${name || "Без имени"}\nСообщение: ${message}`)
                        .catch(() => {});
                      window.open(config.links.telegram, "_blank", "noopener,noreferrer");
                      setToast({
                        title: "Открываю Telegram",
                        text: "Текст сообщения скопирован. На GitHub Pages связь идёт через Telegram."
                      });
                      return;
                    }

                    try {
                      setSending(true);
                      const response = await fetch("/api/contact", {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json"
                        },
                        body: JSON.stringify({ name, message })
                      });

                      const data = (await response.json()) as { ok?: boolean; error?: string };

                      if (!response.ok || !data.ok) {
                        throw new Error(data.error || "Ошибка отправки");
                      }

                      setToast({
                        title: "Сообщение отправлено",
                        text: "Заявка улетела в Telegram."
                      });
                      form.reset();
                    } catch (error) {
                      setToast({
                        title: "Не удалось отправить",
                        text:
                          error instanceof Error
                            ? error.message
                            : "Попробуй ещё раз через пару секунд."
                      });
                    } finally {
                      setSending(false);
                    }
                  }}
                >
                  <label className="grid gap-1">
                    <span className="text-sm text-white/55">Имя</span>
                    <input
                      name="name"
                      placeholder="Как к вам обращаться?"
                      className="glass-soft rounded-3xl border border-white/10 px-4 py-3.5 text-sm text-white/85 outline-none ring-0 ring-neutral-300/30 transition focus:border-white/20 focus:shadow-[0_0_0_1px_rgba(235,235,235,0.22),0_0_26px_rgba(235,235,235,0.10)] md:px-5 md:py-4 md:text-base"
                    />
                  </label>
                  <label className="grid gap-1">
                    <span className="text-sm text-white/55">Сообщение</span>
                    <textarea
                      name="message"
                      placeholder="Опишите процесс, AI-задачу или интеграцию, которую нужно реализовать…"
                      rows={5}
                      className="glass-soft resize-none rounded-3xl border border-white/10 px-4 py-3.5 text-sm text-white/85 outline-none transition focus:border-white/20 focus:shadow-[0_0_0_1px_rgba(188,188,188,0.18),0_0_26px_rgba(188,188,188,0.10)] md:px-5 md:py-4 md:text-base"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={sending}
                    className="glass-pill rounded-3xl px-6 py-3.5 text-sm text-white/85 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60 md:py-4 md:text-base"
                  >
                    {sending ? "Отправляю..." : "Отправить"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer className="w-full px-3 pb-8 pt-4 md:px-8 md:pb-14 md:pt-8 xl:px-14">
        <div className="glass-panel rounded-[22px] p-4 text-center text-xs text-white/55 md:rounded-[28px] md:p-5 md:text-sm">
          <span className="font-display text-white/75">{config.person.name}</span>{" "}
          — {config.person.title} · AI Automation & Applied AI.
        </div>
      </footer>

      <Toast
        show={!!toast}
        title={toast?.title ?? ""}
        text={toast?.text}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
