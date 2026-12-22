import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/lang";
import { EASE } from "./common/motion";
import SplitReveal from "./common/SplitReveal";
import VideoStrip from "./VideoStrip";

const Hero = ({ ready = true }: { ready?: boolean }) => {
  const { t } = useLang();
  const openBudget = () => window.dispatchEvent(new CustomEvent("openBudgetModal"));

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section className="relative overflow-x-clip pt-28 sm:pt-36">
      {/* Brilho atrás do título */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[55%] h-[520px] w-[1100px] max-w-[160vw] -translate-x-1/2 blur-xl"
        style={{ background: "radial-gradient(closest-side, hsl(var(--primary) / 0.17), transparent)" }}
      />

      <div className="container relative flex flex-col items-center text-center">
        <motion.span {...reveal(0.05)} className="eyebrow">
          <span className="h-2 w-2 rounded-full bg-live shadow-[0_0_0_4px_hsl(var(--live)/0.15)]" />
          {t.hero.available}
          <span className="hidden sm:inline">· {t.hero.ctaNote}</span>
        </motion.span>

        <h1 className="heading-xl mt-7">
          <SplitReveal
            trigger="load"
            play={ready}
            delay={0.15}
            segments={[{ text: t.hero.headline }, { text: t.hero.headlineAccent, className: "text-gradient block" }]}
          />
        </h1>

        <motion.p {...reveal(0.25)} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {t.hero.pitch}
        </motion.p>

        <motion.div {...reveal(0.35)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button onClick={openBudget} className="btn-primary">
            {t.navbar.requestBudget}
            <ArrowUpRight size={17} />
          </button>
          <a href="#portfolio" className="btn-glass">
            <Play size={14} className="fill-current" />
            {t.hero.viewWork}
          </a>
        </motion.div>
      </div>

      {/* Só opacidade: um transform aqui prenderia o player de tela cheia dentro da fileira */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative mt-14 sm:mt-16"
      >
        <VideoStrip label={t.hero.highlights} />
      </motion.div>
    </section>
  );
};

export default Hero;
