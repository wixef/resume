import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { PortfolioShot } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Props = { title: string; shots: PortfolioShot[]; preferMobile?: boolean };

function Arrow({ direction }: { direction: "left" | "right" }) {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={direction === "left" ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"}/></svg>;
}

function Expand() {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/></svg>;
}

export default function ShotGallery({ title, shots, preferMobile = false }: Props) {
  const [index, setIndex] = useState(() => preferMobile && shots.length > 1 && window.matchMedia("(max-width: 640px)").matches ? 1 : 0);
  const selected = Math.min(index, Math.max(shots.length - 1, 0));
  const shot = shots[selected];
  const multi = shots.length > 1;
  const dialog = useRef<HTMLDialogElement>(null);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const labelId = useId();
  if (!shot) return null;

  const step = (delta: number) => {
    if (multi) setIndex(current => (current + delta + shots.length) % shots.length);
  };

  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if (!multi || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Home") setIndex(0);
    else if (event.key === "End") setIndex(shots.length - 1);
    else step(event.key === "ArrowLeft" ? -1 : 1);
  };

  const start = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    suppressClick.current = false;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const end = (event: PointerEvent<HTMLButtonElement>) => {
    const drag = pointer.current;
    pointer.current = null;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (multi && Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      suppressClick.current = true;
      step(dx < 0 ? 1 : -1);
    }
  };

  const open = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    dialog.current?.showModal();
  };

  const buttonClass = "gallery-arrow grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-black/75 text-white transition hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

  return (
    <div role="region" aria-roledescription="карусель" aria-label={`Скриншоты: ${title}`} className="shot-gallery min-w-0" onKeyDown={onKey}>
      <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-[#151515] md:rounded-[24px]">
        <button type="button" aria-label={`Увеличить: ${shot.label}`} onClick={open} onPointerDown={start} onPointerUp={end} onPointerCancel={() => {pointer.current = null; suppressClick.current = false;}} className="relative grid w-full touch-pan-y select-none place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#262626_0%,#101010_85%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white aspect-[4/3] sm:aspect-[16/10]">
          <img key={shot.src} src={shot.src} alt={`${title}: ${shot.label}`} className="absolute inset-0 h-full w-full object-contain" loading="lazy" decoding="async" draggable={false} />
          <span className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-lg border border-white/20 bg-black/75 text-white md:right-3 md:top-3" aria-hidden="true"><Expand /></span>
        </button>
        {multi && <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2 md:px-3">
          <button type="button" aria-label="Предыдущий скриншот" className={cn(buttonClass, "pointer-events-auto bg-black/80")} onClick={() => step(-1)}><Arrow direction="left"/></button>
          <button type="button" aria-label="Следующий скриншот" className={cn(buttonClass, "pointer-events-auto bg-black/80")} onClick={() => step(1)}><Arrow direction="right"/></button>
        </div>}
      </div>
      <div className="mt-2 flex min-w-0 items-center justify-between gap-3 text-xs text-white/75 md:mt-3 md:text-sm" aria-live="polite">
        <span className="min-w-0 break-words leading-snug">{shot.label}</span>
        <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 font-mono tabular-nums text-white/75">{selected + 1} / {shots.length}</span>
      </div>
      {multi && <div className="mt-3 flex flex-wrap gap-2" aria-label="Миниатюры скриншотов">
        {shots.map((s, i) => <button key={s.src} type="button" aria-label={`Скриншот ${i+1}: ${s.label}`} aria-pressed={i === selected} onClick={() => setIndex(i)} title={s.label} className={cn("relative h-[52px] w-[76px] shrink-0 overflow-hidden rounded-lg border-2 bg-[#111111] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:h-[60px] md:w-[96px]", i === selected ? "border-white/80 opacity-100" : "border-white/10 opacity-75 hover:border-white/35 hover:opacity-100")}>
          <img src={s.src} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" draggable={false} />
        </button>)}
      </div>}
      <dialog ref={dialog} aria-labelledby={labelId} onKeyDown={onKey} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} className="shot-gallery-dialog m-auto max-h-[96dvh] w-[96vw] max-w-[1500px] overflow-auto rounded-2xl border border-white/20 bg-[#111111] p-3 text-white backdrop:bg-black/85 md:p-4">
        <div className="flex items-center justify-between gap-2 pb-3 text-sm text-white/75">
          <div className="min-w-0"><span id={labelId} className="block font-medium text-white">{title}</span><span className="block text-xs leading-snug md:text-sm">{shot.label} · {selected+1} / {shots.length}</span></div>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className="min-h-11 shrink-0 rounded-xl bg-white/10 px-4 text-white hover:bg-white/20">Закрыть ×</button>
        </div>
        <div className="relative grid place-items-center rounded-xl bg-black">
          <img src={shot.src} alt={`${title}: ${shot.label}`} className="mx-auto max-h-[76dvh] max-w-full object-contain" loading="lazy" draggable={false}/>
          {multi && <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2 md:px-4">
            <button type="button" aria-label="Предыдущий скриншот" className={cn(buttonClass,"pointer-events-auto bg-black/80")} onClick={() => step(-1)}><Arrow direction="left"/></button>
            <button type="button" aria-label="Следующий скриншот" className={cn(buttonClass,"pointer-events-auto bg-black/80")} onClick={() => step(1)}><Arrow direction="right"/></button>
          </div>}
        </div>
      </dialog>
    </div>
  );
}
