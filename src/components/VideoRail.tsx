import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useLang } from "@/lib/lang";
import { driveThumb, videoCategory, type Video } from "@/data/portfolio";

interface VideoRailProps {
  /** Conteúdo à esquerda das setas (título do trilho). */
  header: ReactNode;
  videos: Video[];
  brandName: string;
  /** Mostra a categoria acima do título (marcas com mais de um formato). */
  showCategory?: boolean;
  /** Trilho mais baixo, para painéis que dividem a linha. */
  compact?: boolean;
  onOpen: (video: Video) => void;
}

const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// Trilho horizontal de vídeos com setas e barra de posição. Verticais ocupam a
// altura toda; horizontais entram empilhados, dois por coluna.
const VideoRail = ({ header, videos, brandName, showCategory = false, compact = false, onOpen }: VideoRailProps) => {
  const { t } = useLang();
  const track = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ start: 0, size: 1 });

  const measure = useCallback(() => {
    const el = track.current;
    if (el) setPos({ start: el.scrollLeft / el.scrollWidth, size: el.clientWidth / el.scrollWidth });
  }, []);

  // Trocar de formato volta para o começo do trilho
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.scrollLeft = 0;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [videos, measure]);

  const move = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  const scrollable = pos.size < 0.995;
  const arrow =
    "glass flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:border-primary/60 hover:text-primary disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className={`flex min-w-0 flex-col gap-4 [--h:400px] ${compact ? "" : "lg:[--h:460px] xl:[--h:490px]"}`}>
      <div className="flex items-center justify-between sm:min-h-10 gap-4">
        {header}
        {scrollable && (
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button onClick={() => move(-1)} disabled={pos.start < 0.005} aria-label={`${t.portfolio.prev}: ${brandName}`} className={arrow}>
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => move(1)} disabled={pos.start + pos.size > 0.995} aria-label={`${t.portfolio.next}: ${brandName}`} className={arrow}>
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>

      <ul
        ref={track}
        onScroll={measure}
        className="grid snap-x auto-cols-max grid-flow-col grid-rows-2 justify-start gap-3 overflow-x-auto overscroll-x-contain scrollbar-hide"
        style={{ height: "var(--h)" }}
      >
        {videos.map((video, i) => {
          const category = t.portfolio.categories[videoCategory(video)];
          return (
            <li key={video.driveId} className={`snap-start ${video.horizontal ? "" : "row-span-2"}`}>
              <button
                onClick={() => onOpen(video)}
                aria-label={`${brandName}: ${video.title ?? `${category} ${i + 1}`}`}
                className="group relative block h-full overflow-hidden rounded-[18px] border border-white/10 bg-surface text-left transition-colors duration-300 hover:border-primary/70 focus-visible:-outline-offset-2"
                style={{ width: video.horizontal ? "calc((var(--h) - 12px) / 2 * 16 / 9)" : "calc(var(--h) * 9 / 16)" }}
              >
                {/* no-referrer: o Google recusa (429) as capas quando muitos pedidos chegam com a mesma origem */}
                <img
                  src={video.thumbnail ?? driveThumb(video.driveId)}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  onError={(e) => { e.currentTarget.style.opacity = "0"; }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 via-40% to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-background/50 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Play size={16} className="ml-0.5 fill-current" />
                  </span>
                </span>
                {video.duration !== undefined && (
                  <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white backdrop-blur-sm">
                    {formatDuration(video.duration)}
                  </span>
                )}
                <span className="absolute inset-x-4 bottom-4">
                  {showCategory && video.title && <span className="mb-1 block text-xs font-medium text-white/70">{category}</span>}
                  {/* Sem título e com um formato só, a categoria já está no topo do painel */}
                  {(video.title || showCategory) && (
                    <span className="line-clamp-2 text-xl font-semibold leading-tight tracking-[-0.03em] text-white">{video.title ?? category}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {scrollable && (
        <div aria-hidden className="h-1 overflow-hidden rounded-full bg-white/[0.07]">
          <div className="h-full rounded-full bg-white/45" style={{ width: `${pos.size * 100}%`, marginLeft: `${pos.start * 100}%` }} />
        </div>
      )}
    </div>
  );
};

export default VideoRail;
