import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Play } from "lucide-react";
import { useLang } from "@/lib/lang";
import { clientById, driveEmbed, driveThumb, videoCategory, videos, type Video } from "@/data/portfolio";
import VideoModal from "./VideoModal";

// Vídeos da fileira, na ordem em que passam. Só verticais.
const PICKS = [
  "1oeS_7MTQwSI2rxLhFlcSMO7e75-cXYlB", // BB Seguros
  "1uchzG5LjbWlwCxS2r7EKOKKiIgOG1luM", // 1pra1.bet, Seja no CS
  "1KhjX2HPebI50y_N0YLtFetSZhVAYR1Ul", // Nestlé Professional
  "1_f5PEY0zbC5KL1maHQRjcuaGke2L-Xat", // Cruzeiro Basquete
  "1Ewfs8RCC906IHI4tvh3w3lCVow9wQ59E", // Koin
  "1vtuwD7adlTv9xoFP_Zh0C7tMn2Epx3k5", // 1pra1.bet, No controle
  "1RNyaMTXxTsb53JGa_2tBo_7QOjwOnvty", // BB Seguros
  "1PT9uiNzHya0hSFDnudbEYkQkocyjq_gk", // Group Phoenix
  "1ZxVeqmWX8xQPZpBnmlsk5TQdzb-RiYQ4", // Cruzeiro Basquete
  "1CQW8pJJp7XLzWUZ6FmT0edzOr67qtQkp", // Koin
  "1hL_3fUWbj6j30kDvCHoTeXv4xVuMKccB", // 1pra1.bet
  "1LXsriz7c92_0FxYhaSyhxsaq62h9ygvY", // BB Seguros
];

const ITEMS = PICKS.flatMap((id) => {
  const found = videos.filter((v) => v.driveId === id);
  return found.find((v) => v.thumbnail) ?? found[0] ?? [];
});
// Duas voltas, para preencher telas largas sem buraco
const CARDS = [...ITEMS, ...ITEMS];

const SPEED = 32; // px por segundo
const GAP = 18;

/** Fileira em arco que passa sozinha e pode ser arrastada; o card do centro fica maior. */
const VideoStrip = ({ label }: { label: string }) => {
  const { t } = useLang();
  const root = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<Video | null>(null);
  const [active, setActive] = useState(0);
  const state = useRef({ offset: 0, velocity: 0, hover: false, dragX: null as number | null, moved: 0 });

  // Move os cards direto no DOM: nada re-renderiza por quadro
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const s = state.current;
    const cards = [...el.children] as HTMLElement[];
    let current = -1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let step = 0;
    let speed = SPEED;
    let last = 0;
    let frame = 0;

    const measure = () => {
      width = el.clientWidth;
      step = cards[0].offsetWidth + GAP;
    };
    const place = () => {
      const total = step * cards.length;
      const small = width < 640;
      const drop = small ? 26 : 84;
      const tilt = small ? 4 : 7;
      let nearest = 0;
      let nearestGap = Infinity;
      cards.forEach((card, i) => {
        const x = ((((i * step - s.offset) % total) + total) % total) - step;
        const fromCenter = x + (step - GAP) / 2 - width / 2;
        const gap = Math.abs(fromCenter);
        if (gap < nearestGap) {
          nearestGap = gap;
          nearest = i;
        }
        const hidden = x > width + step;
        card.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) return;
        // -1 na borda esquerda, 0 no centro, 1 na borda direita
        const side = fromCenter / (width / 2);
        const focus = Math.max(0, 1 - gap / step);
        card.style.transform = `translate3d(${x}px, ${side * side * drop}px, 0) rotate(${side * tilt}deg) scale(${0.94 + focus * 0.1})`;
        card.style.zIndex = focus > 0.5 ? "1" : "0";
      });
      if (nearest !== current) {
        current = nearest;
        setActive(nearest % ITEMS.length);
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // Desacelera com o mouse em cima; ao soltar o arrasto, desliza até parar
      const target = still || s.hover || s.dragX !== null ? 0 : SPEED;
      speed += (target - speed) * Math.min(1, dt * 5);
      if (s.dragX === null) {
        s.offset += (speed + s.velocity) * dt;
        s.velocity *= Math.exp(-dt * 4);
      }
      place();
      frame = requestAnimationFrame(tick);
    };

    measure();
    place();
    const resize = new ResizeObserver(() => { measure(); place(); });
    resize.observe(el);
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visible.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
    };
  }, []);

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    Object.assign(state.current, { dragX: e.clientX, moved: 0, velocity: 0 });
  };
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const s = state.current;
    if (s.dragX === null) return;
    const dx = e.clientX - s.dragX;
    s.dragX = e.clientX;
    s.moved += Math.abs(dx);
    s.offset -= dx;
    s.velocity = Math.max(-1200, Math.min(1200, -dx * 30));
    // Só captura depois de virar arrasto, para não engolir o clique no card
    if (s.moved > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
  };
  // Pelo teclado, traz o card em foco para o meio da tela
  const center = (i: number) => {
    const el = root.current;
    if (!el) return;
    const step = (el.children[0] as HTMLElement).offsetWidth + GAP;
    el.scrollLeft = 0;
    Object.assign(state.current, { offset: i * step - el.clientWidth / 2 - step / 2, velocity: 0 });
  };
  const onUp = () => { state.current.dragX = null; };

  return (
    <>
      <ul
        ref={root}
        aria-label={label}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") state.current.hover = true; }}
        onPointerLeave={(e) => {
          state.current.hover = false;
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) onUp();
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDragStart={(e) => e.preventDefault()}
        className="relative h-[calc(var(--w)*16/9+76px)] w-full cursor-grab touch-pan-y select-none overflow-hidden [--w:180px] [mask-image:linear-gradient(90deg,transparent,black_9%,black_91%,transparent)] active:cursor-grabbing sm:h-[calc(var(--w)*16/9+128px)] sm:[--w:220px] xl:[--w:240px]"
      >
        {CARDS.map((video, i) => {
          const name = clientById(video.clientId)?.name ?? "";
          const copy = i >= ITEMS.length;
          return (
            <li key={i} aria-hidden={copy} className="absolute left-0 top-5 w-[var(--w)] will-change-transform">
              <button
                tabIndex={copy ? -1 : 0}
                // detail 0 = teclado; com o mouse, um arrasto não conta como clique
                onClick={(e) => { if (e.detail === 0 || state.current.moved <= 6) setOpen(video); }}
                onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) center(i); }}
                aria-label={[name, video.title].filter(Boolean).join(": ")}
                className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[22px] bg-surface text-left shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] focus-visible:-outline-offset-2"
              >
                <img
                  src={video.thumbnail ?? driveThumb(video.driveId)}
                  alt=""
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => { e.currentTarget.style.opacity = "0"; }}
                />
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                  <Play size={20} className="ml-0.5 fill-current" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Legenda do vídeo que está no centro */}
      <button onClick={() => setOpen(ITEMS[active])} className="group mx-auto flex items-center gap-3.5 rounded-full py-1 pl-1 pr-4 text-left">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110">
          <Play size={15} className="ml-0.5 fill-current" />
        </span>
        <span key={active} className="animate-in fade-in slide-in-from-bottom-1 duration-500">
          <span className="block text-base font-semibold leading-tight tracking-tight sm:text-lg">{clientById(ITEMS[active].clientId)?.name}</span>
          <span className="block text-sm text-muted-foreground">
            {ITEMS[active].title ?? t.portfolio.categories[videoCategory(ITEMS[active])]}
          </span>
        </span>
      </button>

      <VideoModal
        isOpen={open !== null}
        onClose={() => setOpen(null)}
        videoUrl={open ? driveEmbed(open.driveId) : ""}
        title={open ? [clientById(open.clientId)?.name, open.title].filter(Boolean).join(" · ") : ""}
        isVertical
      />
    </>
  );
};

export default VideoStrip;
