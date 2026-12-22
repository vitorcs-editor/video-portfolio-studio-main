import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/lang";
import { brandVideos, type Brand, type Video, type VideoCategory } from "@/data/portfolio";
import VideoRail from "./VideoRail";
import { fadeUp } from "./common/motion";

interface BrandPanelProps {
  brand: Brand;
  /** Marcas com poucos vídeos: cabeçalho em cima, sem coluna lateral. */
  compact?: boolean;
  onOpen: (video: Video) => void;
}

const BrandPanel = ({ brand, compact = false, onOpen }: BrandPanelProps) => {
  const { t } = useLang();
  const [category, setCategory] = useState<VideoCategory | undefined>();
  const shown = useMemo(() => brandVideos(brand, category), [brand, category]);
  const total = brandVideos(brand).length;

  // Luz da cor da marca, vinda do canto de baixo do painel
  const tint = {
    backgroundImage: `radial-gradient(90% 120% at 0% 100%, hsl(${brand.color} / 0.2), transparent 60%)`,
  };
  const panel = "min-w-0 rounded-[28px] border border-white/10 bg-surface/60 p-5 sm:p-6";

  const identity = (
    <div className={`flex min-w-0 items-center gap-3.5 ${compact ? "min-h-[62px]" : ""}`}>
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-background/60">
        <img src={brand.logo} alt="" className="h-8 w-8 object-contain" />
      </span>
      <div className="min-w-0">
        {brand.categories.length === 1 && (
          <p className="truncate text-sm font-medium" style={{ color: `color-mix(in srgb, hsl(${brand.color}) 50%, white)` }}>{t.portfolio.categories[brand.categories[0]]}</p>
        )}
        <h3 className={`font-semibold leading-tight tracking-[-0.04em] ${compact ? "text-xl leading-none" : "text-3xl"}`}>{brand.name}</h3>
      </div>
    </div>
  );

  if (compact) {
    return (
      <motion.article {...fadeUp} style={tint} className={`${panel} ${total === 1 ? "lg:shrink-0" : ""}`}>
        <VideoRail header={identity} videos={shown} brandName={brand.name} compact onOpen={onOpen} />
      </motion.article>
    );
  }

  const formats = [undefined, ...brand.categories];

  return (
    <motion.article {...fadeUp} style={tint} className={`${panel} grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8`}>
      <div className="flex min-w-0 flex-col gap-5">
        {identity}
        {brand.categories.length > 1 && (
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 scrollbar-hide sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:px-0">
            {formats.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat ?? "all"}
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`flex shrink-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors duration-300 ${
                    active
                      ? "border-primary/50 bg-primary/10 text-foreground"
                      : "border-transparent bg-white/[0.03] text-foreground/65 hover:border-white/15 hover:text-foreground"
                  }`}
                >
                  <span className="whitespace-nowrap">{cat ? t.portfolio.categories[cat] : t.portfolio.allFormats}</span>
                  <span className={`tabular-nums ${active ? "text-primary" : "text-muted-foreground"}`}>{brandVideos(brand, cat).length}</span>
                </button>
              );
            })}
          </div>
        )}
        <p className="mt-auto hidden lg:block">
          <span className="block text-7xl font-medium tabular-nums leading-none tracking-tighter">{total}</span>
          <span className="mt-2 block text-sm text-muted-foreground">{t.portfolio.videosCount}</span>
        </p>
      </div>

      <VideoRail
        header={
          <p className="hidden text-sm text-muted-foreground lg:block">
            {brand.categories.length === 1 ? null : category ? t.portfolio.categories[category] : t.portfolio.allFormats}
          </p>
        }
        videos={shown}
        brandName={brand.name}
        showCategory={brand.categories.length > 1}
        onOpen={onOpen}
      />
    </motion.article>
  );
};

export default BrandPanel;
