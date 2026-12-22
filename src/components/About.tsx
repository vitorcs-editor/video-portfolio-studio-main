import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLang } from "@/lib/lang";
import SectionHeader from "./common/SectionHeader";
import CountUp from "./common/CountUp";
import { fadeUp } from "./common/motion";

const TOOLS = [
  "Premiere Pro", "After Effects", "CapCut", "Higgsfield AI", "ElevenLabs",
  "Claude / ChatGPT", "YouTube Studio", "Meta Business Suite", "Canva Pro",
];

const About = () => {
  const { t } = useLang();

  return (
    <section id="sobre" className="relative scroll-mt-24 overflow-x-clip py-14 sm:py-20">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Foto */}
          <motion.figure {...fadeUp} className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[40px] opacity-70 blur-3xl"
              style={{ background: "radial-gradient(closest-side, hsl(var(--primary) / 0.3), transparent)" }}
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10">
              <img src="/vitor-hero.webp" alt={t.about.photoAlt} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent via-40% to-background/80" />
              <figcaption className="glass absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl px-5 py-4">
                <span>
                  <span className="block font-semibold">Vitor Carvalho</span>
                  <span className="text-xs text-muted-foreground">{t.hero.role}</span>
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-live shadow-[0_0_0_4px_hsl(var(--live)/0.15)]" />
              </figcaption>
            </div>
          </motion.figure>

          {/* Texto */}
          <div className="lg:col-span-7">
            <SectionHeader label={t.about.label} title={t.about.title} accent={t.about.titleAccent} />
            <motion.p {...fadeUp} className="-mt-4 text-lg leading-relaxed text-foreground/80">
              {t.about.bio}
            </motion.p>

            <motion.ul {...fadeUp} aria-label={t.hero.toolsLabel} className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-8">
              {TOOLS.map((tool) => (
                <li key={tool} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground/80">{tool}</li>
              ))}
            </motion.ul>

            <dl aria-label={t.hero.stats.label} className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
              {t.hero.stats.items.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1.5 border-l border-white/10 pl-5 sm:first:border-l-0 sm:first:pl-0">
                  <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
                  <dd className="order-1 text-4xl font-medium tabular-nums tracking-[-0.05em] xl:text-5xl">
                    <CountUp value={stat.value.replace(/\+$/, "")} />
                    {stat.value.endsWith("+") && <span className="text-primary">+</span>}
                  </dd>
                </div>
              ))}
            </dl>

            <motion.a {...fadeUp} href="#portfolio" className="btn-primary mt-10 w-fit">
              {t.hero.viewWork}
              <ArrowDown size={17} />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
