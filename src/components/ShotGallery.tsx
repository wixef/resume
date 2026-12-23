import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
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
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const modalBackground = useRef(false);
  const labelId = useId();
  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    html.classList.add("photo-viewer-open");
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      html.classList.remove("photo-viewer-open");
    };
  }, [isOpen]);
  if (!shot) return null;

  const step = (delta: number) => {
    if (multi) {
      setZoomed(false);
      setIndex(current => (current + delta + shots.length) % shots.length);
    }
  };

  const onKey = (event: KeyboardEvent<HTMLElement>) => {
    if (!multi || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === "Home") { setZoomed(false); setIndex(0); }
    else if (event.key === "End") { setZoomed(false); setIndex(shots.length - 1); }
    else step(event.key === "ArrowLeft" ? -1 : 1);
  };

  const start = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    suppressClick.current = false;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const end = (event: PointerEvent<HTMLElement>) => {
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
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    setZoomed(false);
    setIsOpen(true);
  };

  const close = () => dialog.current?.close();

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
        {shots.map((s, i) => <button key={s.src} type="button" aria-label={`Скриншот ${i+1}: ${s.label}`} aria-pressed={i === selected} onClick={() => {setZoomed(false); setIndex(i);}} title={s.label} className={cn("relative h-[52px] w-[76px] shrink-0 overflow-hidden rounded-lg border-2 bg-[#111111] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:h-[60px] md:w-[96px]", i === selected ? "border-white/80 opacity-100" : "border-white/10 opacity-75 hover:border-white/35 hover:opacity-100")}>
          <img src={s.src} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" draggable={false} />
        </button>)}
      </div>}
      <dialog
        ref={dialog}
        aria-labelledby={labelId}
        onKeyDown={onKey}
        onClose={() => { setIsOpen(false); setZoomed(false); }}
        className="shot-gallery-dialog system-cursor fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-white"
      >
        <div className="photo-viewer-frame grid h-full min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-3 p-3 md:gap-4 md:p-6">
          <header className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#181818]/95 px-3 py-2 md:rounded-[22px] md:px-5 md:py-3">
            <div className="min-w-0">
              <span id={labelId} className="block truncate text-sm font-semibold text-white/95 md:text-lg">{title}</span>
              <span className="mt-0.5 block truncate text-xs text-white/60 md:text-sm">{shot.label}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
              <span className="hidden rounded-full px-2 font-mono text-xs tabular-nums text-white/55 sm:block">{selected+1} / {shots.length}</span>
              <button type="button" aria-label={zoomed ? "Вписать в экран" : "Открыть в исходном размере"} aria-pressed={zoomed} title={zoomed ? "Вписать в экран" : "Исходный размер"} onClick={() => setZoomed(v => !v)} className="grid h-11 min-w-11 place-items-center rounded-xl border border-white/15 bg-white/5 px-2 text-xs font-medium text-white/85 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:px-3">{zoomed ? "Fit" : "1:1"}</button>
              <button ref={closeRef} type="button" aria-label="Закрыть просмотр" title="Закрыть (Esc)" onClick={close} className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-white/90 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
              </button>
            </div>
          </header>
          <div className="relative min-h-0 min-w-0">
            <div onPointerDown={zoomed ? undefined : event => {
              modalBackground.current = event.target === event.currentTarget;
              start(event);
            }} onPointerUp={zoomed ? undefined : end} onPointerCancel={() => {pointer.current = null; suppressClick.current = false;}} onClick={event => {
              if (suppressClick.current) { suppressClick.current = false; return; }
              if (modalBackground.current && event.target === event.currentTarget && !zoomed) close();
            }} className={cn("h-full min-h-0 min-w-0 rounded-[20px] md:rounded-[28px]", zoomed ? "overflow-auto bg-black/30" : "flex touch-pan-y items-center justify-center overflow-hidden")}>
              <img key={shot.src} src={shot.src} alt={`${title}: ${shot.label}`} loading={isOpen ? "eager" : "lazy"} draggable={false} className={cn("mx-auto block rounded-lg shadow-[0_20px_70px_rgba(0,0,0,.4)] md:rounded-xl", zoomed ? "h-auto max-h-none w-auto max-w-none" : "h-auto w-auto max-h-full max-w-full object-contain")} />
            </div>
            {multi && <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-1 md:px-3">
              <button type="button" aria-label="Предыдущий скриншот" className={cn(buttonClass, "pointer-events-auto bg-black/80")} onClick={() => step(-1)}><Arrow direction="left"/></button>
              <button type="button" aria-label="Следующий скриншот" className={cn(buttonClass, "pointer-events-auto bg-black/80")} onClick={() => step(1)}><Arrow direction="right"/></button>
            </div>}
          </div>
          <footer className="flex min-w-0 items-center justify-center gap-3">
            {multi && <div className="flex max-w-full items-center gap-2 overflow-x-auto rounded-2xl border border-white/10 bg-[#181818]/95 p-2" aria-label="Миниатюры в полноэкранном просмотре">
              {shots.map((s, i) => <button key={s.src} type="button" aria-pressed={i===selected} aria-label={`Скриншот ${i+1}: ${s.label}`} title={s.label} onClick={() => {setZoomed(false);setIndex(i);}} className={cn("h-12 w-[68px] shrink-0 overflow-hidden rounded-lg border-2 bg-black/60 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white md:h-[60px] md:w-[96px]", i===selected ? "border-white/80 opacity-100" : "border-white/10 opacity-60 hover:border-white/35 hover:opacity-100")}>
                <img src={s.src} alt="" className="block h-full w-full object-contain" loading="lazy" decoding="async" draggable={false}/>
              </button>)}
            </div>}
            <span className={cn("shrink-0 rounded-full bg-white/10 px-3 py-1.5 font-mono text-xs tabular-nums text-white/70", multi && "sm:hidden")}>{selected+1} / {shots.length}</span>
          </footer>
        </div>
      </dialog>
    </div>
  );
}
