import { useRef, useState } from "react";
import type { PortfolioItem } from "@/data/portfolio";
import { cn } from "@/lib/cn";

export default function FeaturedCaseCard({ item }: {item: PortfolioItem}) {
  const info = item.caseStudy!;
  const shots = item.shots ?? [];
  const [selected, setSelected] = useState(() => shots.length > 1 && window.matchMedia("(max-width: 640px)").matches ? 1 : 0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = shots[selected];
  const palette = {
    route: { text: "text-emerald-300", border: "border-emerald-300/20", panel: "bg-emerald-300/[0.045]", button: "border-emerald-300/35 bg-emerald-300/10 text-emerald-100" },
    review: { text: "text-neutral-200", border: "border-neutral-300/20", panel: "bg-neutral-300/[0.045]", button: "border-neutral-300/35 bg-neutral-300/10 text-neutral-100" },
    support: { text: "text-amber-300", border: "border-amber-300/20", panel: "bg-amber-300/[0.045]", button: "border-amber-300/35 bg-amber-300/10 text-amber-100" },
    documents: { text: "text-neutral-200", border: "border-neutral-300/20", panel: "bg-neutral-300/[0.045]", button: "border-neutral-300/35 bg-neutral-300/10 text-neutral-100" }
  }[info.accent];
  const accent = palette.text;
  return (
    <article id={item.id} className={cn("glass-panel relative min-w-0 overflow-hidden rounded-[24px] border p-4 md:rounded-[30px] md:p-7", palette.border)}>
      <header className="relative flex min-w-0 items-center gap-3 md:gap-4">
        <img src={info.icon} alt="" width={58} height={58} className="h-12 w-12 shrink-0 rounded-xl md:h-[58px] md:w-[58px]" />
        <div className="min-w-0 flex-1">
          <p className={cn("text-xs font-medium tracking-wide md:text-sm", accent)}>{info.role}</p>
          <h3 className="mt-1 break-words font-display text-2xl font-semibold leading-tight text-white/95 md:text-4xl">{item.title}</h3>
        </div>
      </header>
      <div className="mt-5 grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:items-start xl:gap-8 md:mt-7">
        <div className="min-w-0">
          {shot && <>
            <button type="button" className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" onClick={() => dialog.current?.showModal()} aria-label={`Увеличить: ${shot.label}`}>
              <img src={shot.src} alt={`${item.title}: ${shot.label}`} className={cn("mx-auto block max-h-[34rem] w-full object-contain", selected > 0 && "max-w-[360px]")} loading="lazy" />
              <span className="absolute bottom-3 right-3 rounded-lg bg-black/75 px-3 py-1.5 text-xs text-white/85">Увеличить ↗</span>
            </button>
            <div className="mt-2 flex flex-wrap gap-2" aria-label="Скриншоты проекта">
              {shots.map((s, i) => <button key={s.src} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)} className={cn("min-h-11 rounded-xl border px-3 py-2 text-xs md:text-sm", i === selected ? "border-white/30 bg-white/10 text-white" : "border-white/10 text-white/60 hover:text-white")}>{i === 0 ? "Рабочий экран" : i === 1 ? "Мобильный экран" : s.label}</button>)}
            </div>
            <dialog ref={dialog} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className="m-auto max-h-[96dvh] w-[96vw] max-w-[1500px] overflow-auto rounded-2xl border border-white/20 bg-[#131313] p-3 text-white backdrop:bg-black/85">
              <div className="flex items-center justify-between gap-3 pb-3 text-sm text-white/70"><span>{shot.label}</span><button autoFocus type="button" onClick={() => dialog.current?.close()} className="min-h-11 shrink-0 rounded-xl bg-white/10 px-4 text-white">Закрыть</button></div>
              <img src={shot.src} alt={`${item.title}: ${shot.label}`} className="mx-auto max-h-[80dvh] max-w-full object-contain" />
            </dialog>
          </>}
          {info.diagram && <div className={cn("rounded-2xl border bg-[#131313] p-5 md:p-8", palette.border)} aria-label="Схема процесса проекта">
            <div className="flex items-center justify-between gap-3"><span className={cn("text-xs font-semibold tracking-widest uppercase", accent)}>OSK AI / WORKFLOW</span><span className="rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/65">Закрытый репозиторий</span></div>
            <div className="mt-4 flex items-center gap-3"><img src={info.icon} alt="" width={44} height={44}/><h4 className="text-lg font-semibold text-white/95 md:text-2xl">Обработка документов</h4></div>
            <ol className="mt-5 grid gap-2">{info.workflow.map((step, i) => <li key={step} className="rounded-xl border border-white/10 bg-white/[0.04] p-4"><span className={cn("mr-3 font-mono text-sm", accent)}>0{i+1}</span><span className="font-medium text-white/90">{step}</span></li>)}</ol>
            <p className="mt-4 text-xs leading-relaxed text-white/60">Схема процесса · интерфейс не публикуется</p>
          </div>}
          <div className="mt-4 flex flex-wrap gap-2">{item.stack.map(s => <span key={s} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/75 md:text-sm">{s}</span>)}</div>
        </div>
        <div className="min-w-0">
          <p className="text-[15px] leading-relaxed text-white/85 md:text-lg">{item.description}</p>
          <ol className="mt-4 grid grid-cols-1 gap-1 min-[400px]:grid-cols-3" aria-label="Этапы процесса">
            {info.workflow.map((step, index) => <li key={step} className="flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-black/15 p-2 text-xs leading-snug text-white/80 md:text-sm"><span className={cn("font-mono font-semibold", accent)}>0{index+1}</span><span>{step}</span></li>)}
          </ol>
          <h4 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-widest text-white/60">Инженерный подход</h4>
          <ul className="grid gap-2 text-sm leading-relaxed text-white/80 md:text-base">{info.engineering.map(point => <li key={point} className="flex gap-2"><span aria-hidden="true" className={accent}>✓</span><span>{point}</span></li>)}</ul>
          <div className={cn("mt-5 rounded-xl border p-3 md:p-4", palette.border, palette.panel)}>
            <h4 className={cn("text-xs font-semibold tracking-wide uppercase", accent)}>{info.validationTitle ?? "Проверка на живой модели"}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-white/85">{info.validation}</p>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/60 md:text-sm">{info.availability}</p>
          <p className="mt-2 text-xs leading-relaxed text-white/55 md:text-sm">{info.contribution ?? "Мой вклад: требования, разработка и приёмка с AI-инструментами."}</p>
          <div className="mt-5 flex flex-wrap gap-2">{item.links?.map((link, index) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={cn("inline-flex min-h-11 items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium transition hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white", index === 0 ? palette.button : "border-white/15 text-white/80")}>{link.label}</a>)}</div>
        </div>
      </div>
    </article>
  );
}
