import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { portfolioItems } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const featured = [
  { id: "osk-studio", title: "OSK Studio", type: "Свой бизнес · Founder", line: "Студия разработки и автоматизации. Клиентские проекты, собственные продукты и команда." },
  { id: "osk-ai", title: "OSK AI / Оскар", type: "Собственный продукт · Applied AI", line: "Десктопный AI-ассистент: агентные режимы, инструменты, локальные и облачные модели." },
  { id: "osk-platform", title: "OSK Platform", type: "Система для бизнеса · Operations", line: "CRM, Genesis и Control: внутренний цикл работы студии от лида до запуска сайта." },
  { id: "osk-leads", title: "OSK Leads", type: "AI-автоматизация · Sales", line: "Поиск клиентов, AI-оценка потенциальных лидов и управление воронкой." },
  { id: "osk-ai-logistics", title: "OSK AI Logistics", type: "AI-автоматизация · Logistics", line: "От текста заявки до проверенного расчёта стоимости перевозки и предложения." },
  { id: "osk-ai-documents", title: "OSK AI Documents", type: "Командная работа · Document AI", line: "Структурированное извлечение данных, сверка документа и экспорт после подтверждения." },
  { id: "osk-ai-support", title: "OSK AI Support", type: "Командная работа · Customer support", line: "Классификация обращений, база знаний, черновики ответов и эскалация." },
].flatMap(meta => {
  const item = portfolioItems.find(p => p.id === meta.id);
  const shot = item?.shots?.[0];
  return item && shot ? [{...meta, src: shot.src}] : [];
});

function Chevron({ next }: {next?: boolean}) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={next ? "m10 6 6 6-6 6" : "m14 6-6 6 6 6"}/></svg>;
}

const time = 6200;

export default function HeroShowcase({ onCase }: {onCase: (id: string) => void}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const swipe = useRef<{x: number; y: number} | null>(null);
  const reduced = useReducedMotion();
  const inView = useInView(root, { amount: 0.3 });
  const item = featured[index];
  const count = featured.length;
  const running = playing && !reduced && inView && !hovering && !focusWithin;
  useEffect(() => {
    if (!running || count < 2) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setIndex(current => (current+1) % count);
    }, time);
    return () => window.clearTimeout(timer);
  }, [running, count, index]);
  if (!item) return null;
  const choose = (i: number) => {
    setDirection(i >= index ? 1 : -1);
    setIndex((i+count)%count);
    setPlaying(false);
  };
  const key = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      choose(index + (event.key === "ArrowRight" ? 1 : -1));
    }
  };
  const pointerStart = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipe.current = {x:event.clientX, y:event.clientY};
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipe.current; swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.25) choose(index + (dx < 0 ? 1 : -1));
  };
  const arrowClass = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white/85 transition hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
  const variants = {
    enter: (d:number) => ({ opacity:0, x: d*22, scale:0.99 }),
    center: { opacity:1, x:0, scale:1 },
    exit: (d:number) => ({ opacity:0, x: d*-22, scale:0.99 })
  };
  return (
    <div ref={root} role="region" aria-roledescription="карусель" aria-label="Избранные проекты" onKeyDown={key} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onFocusCapture={() => setFocusWithin(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false); }} className="relative min-w-0 w-full">
      <div className="mb-3 flex items-center justify-between gap-3 md:mb-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/70 md:text-xs">Избранные работы</h2>
        <span className="font-mono text-xs tabular-nums text-white/55">{String(index+1).padStart(2,"0")} <span className="text-white/30">/</span> {String(count).padStart(2,"0")}</span>
      </div>
      <div className="relative overflow-hidden rounded-[18px] border border-white/15 bg-[#0b0b0b] shadow-[0_24px_70px_rgba(0,0,0,.4)] md:rounded-[24px]">
        <div className="relative flex aspect-[16/10] w-full lg:max-h-[52svh] touch-pan-y select-none items-center justify-center bg-[#0b0b0b]" onPointerDown={pointerStart} onPointerUp={pointerEnd} onPointerCancel={()=>{swipe.current=null}}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div key={item.id} custom={direction} variants={variants} initial={reduced ? false : "enter"} animate="center" exit={reduced ? "center" : "exit"} transition={{duration:reduced ? 0 : .42,ease:[.22,1,.36,1]}} className="absolute inset-0">
              <img src={item.src} alt={`${item.title} — рабочий интерфейс`} className="block h-full w-full object-contain" draggable={false} fetchPriority={index === 0 ? "high" : "auto"}/>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5" aria-label="Выбрать проект">
        {featured.map((f,i)=><button key={f.id} type="button" aria-label={`Показать ${f.title}`} aria-pressed={i===index} title={f.title} onClick={()=>choose(i)} className="group relative flex h-5 min-w-0 items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
          <span className={cn("relative block h-[3px] w-full overflow-hidden rounded-full bg-white/15 transition group-hover:bg-white/35",i===index && !running && "bg-white/90")}>
            {i===index && running && <motion.span key={`${index}-${running}`} className="absolute inset-0 origin-left rounded-full bg-white" initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:time/1000,ease:"linear"}}/>}
          </span>
        </button>)}
      </div>
      <div className="mt-2 flex min-w-0 items-start justify-between gap-3 md:mt-3 md:gap-5">
        <div className="min-w-0 flex-1">
          <AnimatePresence initial={false} mode="wait">
            <motion.div key={item.id} initial={reduced ? false : {opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:reduced ? 0 : .18}} className="min-w-0">
              <div className="text-[10px] font-medium uppercase tracking-[.10em] text-white/50 md:text-xs">{item.type}</div>
              <h3 className="mt-1 break-words font-display text-xl font-semibold leading-tight text-white md:text-3xl">{item.title}</h3>
              <p aria-live={playing ? "off" : "polite"} className="mt-1.5 min-h-[2.8em] text-sm leading-snug text-white/65 md:text-base">{item.line}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
          {!reduced && <button type="button" onClick={()=>setPlaying(v=>!v)} aria-label={playing ? "Остановить автопрокрутку" : "Запустить автопрокрутку"} className="grid h-9 w-9 place-items-center text-white/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{playing ? <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="3" height="12" rx="1"/><rect x="12" y="4" width="3" height="12" rx="1"/></svg> : <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6 4l10 6-10 6z"/></svg>}</button>}
          <button type="button" className={arrowClass} aria-label="Предыдущий проект" onClick={()=>choose(index-1)}><Chevron/></button>
          <button type="button" className={arrowClass} aria-label="Следующий проект" onClick={()=>choose(index+1)}><Chevron next/></button>
        </div>
      </div>
      <button type="button" onClick={()=>{setPlaying(false);onCase(item.id)}} className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-white/88 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Подробнее о проекте <span aria-hidden="true">↗</span></button>
    </div>
  );
}
