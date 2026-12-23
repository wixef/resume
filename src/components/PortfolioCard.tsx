import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { PortfolioItem } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Props = {
  item: PortfolioItem;
  index: number;
  onOpen: () => void;
};

export default function PortfolioCard({ item, index, onOpen }: Props) {
  const subtitle = useMemo(() => item.stack.slice(0, 3).join(" · "), [item.stack]);
  const shots = item.shots ?? [];
  const hasShots = shots.length > 0;
  const [shotIndex, setShotIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [zoomOpen, setZoomOpen] = useState(false);
  const activeShot = shots[Math.min(shotIndex, Math.max(shots.length - 1, 0))];
  const dragX = useRef<number | null>(null);
  const reverse = index % 2 === 1;
  const showMedia = Boolean(item.video) || hasShots;

  const stepShot = (delta: number) => {
    if (shots.length < 2) return;
    setShotIndex((current) => (current + delta + shots.length) % shots.length);
  };
  useEffect(() => {
    if (!autoPlay || shots.length < 2) return;
    const timer = window.setInterval(() => {
      setShotIndex((current) => (current + 1) % shots.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [autoPlay, shots.length]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  const mediaRef = useRef<HTMLDivElement | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const [allowPreviewVideo, setAllowPreviewVideo] = useState(false);
  const mediaInView = useInView(mediaRef, {
    once: false,
    amount: 0.35,
    margin: "180px 0px"
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: coarse), (max-width: 820px)");
    const update = () => setAllowPreviewVideo(!media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const video = previewVideoRef.current;
    if (!video) return;
    if (!allowPreviewVideo) {
      video.pause();
      return;
    }

    if (mediaInView) {
      void video.play().catch(() => {});
      return;
    }

    video.pause();
  }, [allowPreviewVideo, mediaInView]);

  return (
    <motion.div
      className="min-w-0"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={cn(
          "glass-panel group w-full min-w-0 max-w-full rounded-[24px] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-neon md:rounded-[32px] md:p-6",
          item.video && "xl:grid xl:min-h-[34rem] xl:grid-cols-2 xl:items-stretch xl:gap-8",
          hasShots && "xl:grid xl:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] xl:items-center xl:gap-8"
        )}
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-neonCyan/10 blur-2xl" />
          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-neonPink/10 blur-2xl" />
        </div>

        {showMedia ? (
        <div
          ref={mediaRef}
          className={cn(
            "relative min-w-0",
            reverse ? "xl:order-2" : "xl:order-1"
          )}
        >
          {item.video ? (
            <button
              type="button"
              onClick={onOpen}
              className="glass-soft relative block h-full w-full max-w-full overflow-hidden rounded-[28px] border border-white/10 text-left"
            >
              <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,transparent,rgba(6,8,12,0.14)_45%,rgba(6,8,12,0.72))]" />
              <div className="absolute left-5 top-5 z-[2]">
                <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85 md:px-4 md:py-2 md:text-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-neonCyan shadow-[0_0_16px_rgba(131,189,243,0.85)]" />
                  Смотреть проект
                </span>
              </div>
              <div className="absolute bottom-5 right-5 z-[2]">
                <span className="glass-pill rounded-full px-3 py-1.5 text-xs text-white/75 md:px-4 md:py-2 md:text-sm">
                  fullscreen
                </span>
              </div>
              {item.video && allowPreviewVideo && (mediaInView || !item.poster) ? (
                <video
                  ref={previewVideoRef}
                  className="pointer-events-none aspect-[16/10] h-full min-h-[13rem] w-full object-cover md:min-h-[18rem] xl:min-h-[31rem]"
                  src={item.video}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                />
              ) : item.poster ? (
                <img
                  className="pointer-events-none aspect-[16/10] h-full min-h-[13rem] w-full object-cover md:min-h-[18rem] xl:min-h-[31rem]"
                  src={item.poster}
                  alt={item.title}
                  loading="lazy"
                />
              ) : (
                <div className="flex aspect-[16/10] h-full min-h-[13rem] w-full items-end bg-[radial-gradient(circle_at_top,rgba(131,189,243,0.12),transparent_42%),linear-gradient(180deg,#101924_0%,#070b10_100%)] p-4 md:min-h-[18rem] md:p-6 xl:min-h-[31rem]">
                  <div className="font-display text-2xl font-semibold text-white/92 md:text-5xl">
                    {item.title}
                  </div>
                </div>
              )}
            </button>
          ) : activeShot ? (
            <div
              className="glass-soft relative min-w-0 overflow-hidden rounded-[28px] border border-white/10 bg-[#080b12]"
              onPointerDown={(event) => {
                dragX.current = event.clientX;
              }}
              onPointerUp={(event) => {
                if (dragX.current === null) return;
                const delta = event.clientX - dragX.current;
                dragX.current = null;
                if (delta > 48) stepShot(-1);
                else if (delta < -48) stepShot(1);
              }}
              onPointerCancel={() => {
                dragX.current = null;
              }}
            >
              <button type="button" className="flex w-full items-center justify-center cursor-zoom-in" onClick={() => setZoomOpen(true)} aria-label="Увеличить скриншот">
                <img
                  key={activeShot.src}
                  src={activeShot.src}
                  alt={`${item.title}: ${activeShot.label}`}
                  className="block max-h-[34rem] w-full object-contain"
                  loading="lazy"
                  draggable={false}
                />
              </button>
              {zoomOpen ? (
                <div className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-xl" onClick={() => setZoomOpen(false)}>
                  <button type="button" className="absolute right-5 top-5 rounded-full bg-white/10 px-4 py-2 text-white" onClick={() => setZoomOpen(false)}>Закрыть ✕</button>
                  <img src={activeShot.src} alt={`${item.title}: ${activeShot.label}`} className="max-h-full max-w-full object-contain" onClick={(event) => event.stopPropagation()} />
                </div>
              ) : null}
              {shots.length > 1 ? (
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-10">
                  <button
                    type="button"
                    onClick={() => { setAutoPlay(false); stepShot(-1); }}
                    className="glass-pill grid h-9 w-9 place-items-center rounded-full text-sm text-white/85"
                    aria-label="Предыдущий скриншот"
                  >
                    ←
                  </button>
                  <div className="flex items-center gap-2">
                    {shots.map((shot, shotIdx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => { setAutoPlay(false); setShotIndex(shotIdx); }}
                        aria-label={shot.label}
                        className={cn(
                          "h-1.5 rounded-full transition",
                          shotIdx === shotIndex ? "w-6 bg-neonCyan" : "w-1.5 bg-white/40"
                        )}
                      />
                    ))}
                    <span className="ml-1 text-[11px] text-white/70">{activeShot.label}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setAutoPlay(false); stepShot(1); }}
                    className="glass-pill grid h-9 w-9 place-items-center rounded-full text-sm text-white/85"
                    aria-label="Следующий скриншот"
                  >
                    →
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
        ) : null}

        <div
          className={cn(
            "relative flex min-w-0 max-w-full flex-col justify-between",
            showMedia && "pt-4 xl:pt-0",
            showMedia && (reverse ? "xl:order-1" : "xl:order-2")
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs text-white/55 md:text-base">{item.category}</div>
              <div className="mt-1 break-words font-display text-xl font-semibold text-white/92 md:text-4xl">
                {item.title}
              </div>
            </div>
            {item.video ? (
              <button
                type="button"
                onClick={onOpen}
                className="glass-pill hidden h-10 min-w-10 place-items-center rounded-2xl px-3 text-[11px] text-white/65 transition hover:bg-white/10 md:grid md:h-11 md:min-w-11 md:text-xs"
              >
                video
              </button>
            ) : null}
          </div>
          <p className="mt-3 max-w-2xl break-words text-[15px] leading-relaxed text-white/74 md:mt-5 md:text-xl">
            {item.description}
          </p>
          {item.stack.includes("Наш дизайн") ? (
            <div className="mt-3 text-xs font-medium tracking-wide text-neonCyan/85 md:text-base">
              Дизайн сайта выполнен мной.
            </div>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            {item.stack.slice(0, 4).map((s) => (
              <span
                key={s}
                className="glass-pill rounded-full px-2.5 py-1.5 text-[11px] text-white/72 md:px-3.5 md:py-2 md:text-sm"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 md:mt-8 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <div className="hidden text-sm text-white/45 md:block md:text-base">{subtitle}</div>
            <div className="grid min-w-0 grid-cols-1 gap-3 sm:flex sm:flex-wrap">
              {item.video ? (
                <button
                  type="button"
                  onClick={onOpen}
                  className="glass-pill w-full rounded-3xl px-5 py-3 text-sm text-white/85 transition hover:bg-white/10 sm:w-auto md:text-base"
                >
                  Смотреть
                </button>
              ) : null}
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill w-full rounded-3xl px-5 py-3 text-center text-sm text-neonCyan transition hover:bg-white/10 hover:text-white/92 sm:w-auto md:text-base"
                >
                  {item.href.includes("t.me") ? "Открыть бота →" : "Открыть сайт →"}
                </a>
              ) : null}
              {item.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill w-full rounded-3xl px-5 py-3 text-center text-sm text-neonCyan transition hover:bg-white/10 hover:text-white/92 sm:w-auto md:text-base"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
