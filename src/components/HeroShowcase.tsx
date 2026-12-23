import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { portfolioItems } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const featured = [
  { id: "osk-ai-code-reviewer", type: "Инженерный инструмент", line: "AI-ревью diff с проверяемыми доказательствами, тестами и решением разработчика." },
  { id: "osk-ai", type: "Собственный AI-продукт", line: "Десктопный AI-ассистент с агентными режимами, инструментами и голосом." },
  { id: "osk-ai-logistics", type: "Бизнес-автоматизация", line: "От текста заявки до проверенного расчёта перевозки и коммерческого предложения." },
  { id: "osk-ai-documents", type: "Командный кейс OSK", line: "Извлечение реквизитов из документов, сверка и экспорт после подтверждения." },
  { id: "osk-leads", type: "Внутренний продукт OSK", line: "Сбор компаний, AI-оценка потенциальных клиентов и воронка продаж." },
  { id: "osk-platform", type: "Операционная система студии", line: "CRM, генерация сайтов и управление контентом в едином рабочем процессе." },
  { id: "osk-ai-support", type: "Командный кейс OSK", line: "Классификация обращений, база знаний, черновики ответов и эскалация." },
].flatMap(meta => {
  const item = portfolioItems.find(p => p.id === meta.id);
  const shot = item?.shots?.[0];
  return item && shot ? [{...meta, title: item.title, src: shot.src, stack: item.stack.slice(0, 3)}] : [];
});

function Chevron({ next }: {next?: boolean}) {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={next ? "m10 6 6 6-6 6" : "m14 6-6 6 6 6"}/></svg>;
}

export default function HeroShowcase({ onCase }: {onCase: (id: string) => void}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const swipe = useRef<{x: number; y: number} | null>(null);
  const reduced = useReducedMotion();
  const inView = useInView(root, { amount: 0.3 });
  const item = featured[index];
  const count = featured.length;
  useEffect(() => {
    if (!playing || reduced || !inView || hovering || focusWithin || count < 2) return;
    const timer = window.setInterval(() => setIndex(current => (current+1) % count), 6000);
    return () => window.clearInterval(timer);
  }, [playing, reduced, inView, hovering, focusWithin, count, index]);
  if (!item) return null;
  const choose = (i: number) => { setIndex((i+count)%count); setPlaying(false); };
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
  const arrowClass = "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-black/70 text-white transition hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
  return (
    <div ref={root} role="region" aria-roledescription="карусель" aria-label="Избранные проекты" onKeyDown={key} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onFocusCapture={() => setFocusWithin(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false); }} className="relative min-w-0 w-full overflow-hidden rounded-[24px] border border-white/15 bg-[linear-gradient(160deg,#292929,#111111_68%)] shadow-[0_30px_90px_rgba(0,0,0,.4)] md:rounded-[30px]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 md:px-5">
        <div className="flex min-w-0 items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full bg-white/90 shadow-[0_0_14px_rgba(255,255,255,.55)]"/><h2 className="truncate text-sm font-semibold text-white/90 md:text-base">Избранные проекты</h2></div>
        <div className="flex shrink-0 items-center gap-2"><span className="font-mono text-xs tabular-nums text-white/65">{String(index+1).padStart(2,"0")} / {String(count).padStart(2,"0")}</span>{!reduced && <button type="button" onClick={()=>setPlaying(v=>!v)} aria-label={playing ? "Остановить автопрокрутку" : "Запустить автопрокрутку"} className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/80 hover:bg-white/10">{playing ? <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="3" height="12" rx="1"/><rect x="12" y="4" width="3" height="12" rx="1"/></svg> : <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6 4l10 6-10 6z"/></svg>}</button>}</div>
      </div>
      <div className="p-3 md:p-4">
        <div className="relative overflow-hidden rounded-[16px] border border-white/15 bg-[#0d0d0d] md:rounded-[20px]">
          <div className="relative flex aspect-[16/10] w-full lg:max-h-[48svh] touch-pan-y select-none items-center justify-center bg-[radial-gradient(ellipse_at_center,#262626,#101010_85%)]" onPointerDown={pointerStart} onPointerUp={pointerEnd} onPointerCancel={()=>{swipe.current=null}}>
            <motion.img key={item.src} src={item.src} alt={`${item.title} — рабочий интерфейс`} initial={reduced ? false : {opacity:0.35}} animate={{opacity:1}} transition={{duration:.26}} className="absolute inset-0 h-full w-full object-contain" draggable={false} fetchPriority={index === 0 ? "high" : "auto"}/>
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2 md:px-3">
            <button type="button" className={cn(arrowClass,"pointer-events-auto")} aria-label="Предыдущий проект" onClick={()=>choose(index-1)}><Chevron/></button>
            <button type="button" className={cn(arrowClass,"pointer-events-auto")} aria-label="Следующий проект" onClick={()=>choose(index+1)}><Chevron next/></button>
          </div>
        </div>
        <div className="min-w-0 px-1 pb-1 pt-3.5 md:px-2 md:pt-4">
          <div className="text-[11px] font-medium uppercase tracking-wide text-white/55 md:text-xs">{item.type}</div>
          <div className="mt-1 flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="min-w-0 break-words font-display text-xl font-semibold text-white md:text-2xl">{item.title}</h3>
            <button type="button" onClick={()=>{setPlaying(false);onCase(item.id)}} className="shrink-0 rounded-lg text-sm font-medium text-white/85 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">Кейс ↗</button>
          </div>
          <p aria-live={playing ? "off" : "polite"} className="mt-1 min-h-[2.8em] text-sm leading-snug text-white/70 md:text-base">{item.line}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">{item.stack.map(s=><span key={s} className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/65 md:text-xs">{s}</span>)}</div>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1.5 md:gap-2" aria-label="Выбрать проект">
          {featured.map((f,i)=><button key={f.id} type="button" aria-label={`Показать ${f.title}`} aria-pressed={i===index} title={f.title} onClick={()=>choose(i)} className={cn("relative min-w-0 aspect-[16/10] max-h-[60px] overflow-hidden rounded-md border-2 bg-[#111111] transition md:rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-white",i===index ? "border-white/75 opacity-100" : "border-white/10 opacity-60 hover:border-white/35 hover:opacity-100")}><img src={f.src} alt="" draggable={false} className="h-full w-full object-cover" decoding="async"/></button>)}
        </div>
      </div>
    </div>
  );
}
