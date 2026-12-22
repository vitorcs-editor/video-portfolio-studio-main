import { useState, useEffect } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/lang";
import { brands, clientById, driveEmbed, type Video, type VideoCategory } from "@/data/portfolio";
import BrandPanel from "./BrandPanel";
import VideoModal from "./VideoModal";
import SectionHeader from "./common/SectionHeader";
import { fadeUp } from "./common/motion";

// Marcas com até este número de vídeos dividem a mesma linha
const COMPACT_MAX = 3;

const openBudget = () => window.dispatchEvent(new CustomEvent("openBudgetModal"));

const Portfolio = () => {
  const { t } = useLang();
  const [activeBrand, setActiveBrand] = useState<string>("all");
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Clique em um logo da faixa de clientes: mostra só o painel daquela marca
  useEffect(() => {
    const handleSelectClient = (e: Event) => {
      const { client } = (e as CustomEvent<{ category: VideoCategory; client: string }>).detail;
      const brand = brands.find((b) => b.name === clientById(client)?.name);
      setActiveBrand(brand?.name ?? "all");
      document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("selectClient", handleSelectClient);
    return () => window.removeEventListener("selectClient", handleSelectClient);
  }, []);

  const openVideo = (video: Video) => {
    setSelectedVideo(video);
    setIsModalOpen(true);
  };

  const shown = brands.filter((b) => activeBrand === "all" || b.name === activeBrand);
  const large = shown.filter((b) => b.videos.length > COMPACT_MAX);
  const small = shown.filter((b) => b.videos.length <= COMPACT_MAX);
  const filters: Array<{ id: string; name: string; logo?: string }> = [
    { id: "all", name: t.portfolio.allClients },
    ...brands.map((b) => ({ id: b.name, name: b.name, logo: b.logo })),
  ];

  return (
    <section id="portfolio" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="container">
        <SectionHeader
          align="center"
          size="xl"
          label={t.portfolio.label}
          title={t.portfolio.title}
          accent={t.portfolio.titleAccent}
          description={t.portfolio.description}
        />

        <div className="-mx-5 mb-6 flex overflow-x-auto px-5 scrollbar-hide sm:mx-0 sm:px-0">
          <div role="group" aria-label={t.portfolio.filterLabel} className="glass mx-auto flex w-max shrink-0 gap-1 rounded-full p-1.5">
            {filters.map((f) => {
              const active = activeBrand === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActiveBrand(f.id)}
                  aria-pressed={active}
                  className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm transition-colors duration-300 ${
                    active ? "bg-primary/15 font-semibold text-foreground ring-1 ring-inset ring-primary/60" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {f.logo && <img src={f.logo} alt="" className="h-5 w-5 object-contain" />}
                  {f.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {large.map((brand) => (
            <BrandPanel key={brand.name} brand={brand} onOpen={openVideo} />
          ))}

          <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap xl:flex-nowrap">
            {small.map((brand) => (
              <BrandPanel key={brand.name} brand={brand} compact onOpen={openVideo} />
            ))}

            {/* Espaço reservado para o próximo cliente */}
            <motion.button
              {...fadeUp}
              onClick={openBudget}
              className="group flex min-h-40 min-w-[220px] flex-1 flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-white/20 p-6 text-center transition-colors hover:border-primary/70"
            >
              <Plus size={24} strokeWidth={1.5} className="text-primary" />
              <span className="text-xl font-semibold tracking-tight">{t.portfolio.yourBrand}</span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-primary">
                {t.portfolio.yourBrandCta} <ArrowUpRight size={14} />
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        videoUrl={selectedVideo ? driveEmbed(selectedVideo.driveId) : ""}
        title={selectedVideo ? [clientById(selectedVideo.clientId)?.name, selectedVideo.title].filter(Boolean).join(" · ") : ""}
        isVertical={!selectedVideo?.horizontal}
      />
    </section>
  );
};

export default Portfolio;
