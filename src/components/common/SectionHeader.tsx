import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import SplitReveal from "./SplitReveal";

interface SectionHeaderProps {
  label: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  /** "xl": título gigante, para a seção principal da página. */
  size?: "md" | "xl";
}

const SectionHeader = ({ label, title, accent, description, align = "left", size = "md" }: SectionHeaderProps) => (
  <motion.div {...fadeUp} className={`mb-12 sm:mb-16 ${size === "xl" ? "" : "max-w-3xl"} ${align === "center" ? "mx-auto text-center" : ""}`}>
    <span className="eyebrow">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      {label}
    </span>
    <h2 className={`${size === "xl" ? "heading-xl" : "heading"} mt-6`}>
      <SplitReveal segments={[{ text: title }, ...(accent ? [{ text: ` ` }, { text: accent, className: "text-gradient" }] : [])]} delay={0.15} />
    </h2>
    {description && (
      <p className={`mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg ${align === "center" ? "mx-auto" : ""}`}>
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeader;
