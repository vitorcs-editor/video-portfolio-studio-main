import { driveThumb } from "@/data/portfolio";

// Três vídeos reais por serviço, na ordem de `services.items`; o do meio fica na
// frente. Evite repetir os da fileira do topo (`PICKS`, em VideoStrip).
const COVERS: Array<{ horizontal?: boolean; items: [string, string, string] }> = [
  // Ads: BB Seguros
  { items: ["1Ing_b82txzwk4fk2QZ6CplulxPlwcfNw", "14o9-i23r5wdKnw_zpZLMdEUMyNCUkSke", "1T14SDaks-UOHwkc_DNUeuPQjNI1nqB_W"] },
  // Reels: 1pra1.bet e Cruzeiro Basquete
  { items: ["1P8KrOuwfs-TEM8SSNtGn0d2mtqQJTK0h", "1D4z_d_od0DOlSOB_fOQPLy4qG6nbJKGv", "1DG7z6-o97jGl14MN_-FXcHGiMde1KOjj"] },
  // VSL: Group Phoenix
  { horizontal: true, items: ["1ImRRGbxwR2jbeDMBsm9r9F-hY8X74kIR", "11noURsC5U0aEh5ayDTJip8ZoDbby2vHh", "17xlLvnC6nxgJPbOWgaQzG7MGxoO-V-Qo"] },
  // Motion e IA: 1pra1.bet
  { items: ["1O4gxYyRAxqIAXvbgfLdabFOjBqcVBOC0", "19AJawFwaNoRQqdJNqJNtwGwJjU_OGDZZ", "1LVVxEmrP-N28X_w_Zgz7dNJc5QXRpfru"] },
];

const POSITION = {
  vertical: [
    "-translate-x-[88%] translate-y-[9%] -rotate-[8deg] group-hover:-translate-x-[104%] group-hover:-rotate-[11deg]",
    "z-10 group-hover:-translate-y-[3%]",
    "translate-x-[88%] translate-y-[9%] rotate-[8deg] group-hover:translate-x-[104%] group-hover:rotate-[11deg]",
  ],
  horizontal: [
    "-translate-x-[42%] translate-y-[2%] -rotate-[6deg] group-hover:-translate-x-[54%] group-hover:-rotate-[8deg]",
    "z-10 group-hover:-translate-y-[4%]",
    "translate-x-[42%] translate-y-[2%] rotate-[6deg] group-hover:translate-x-[54%] group-hover:rotate-[8deg]",
  ],
};

// Leque de capas que abre ao passar o mouse no cartão (precisa de um pai com `group`)
const ServiceCovers = ({ index }: { index: number }) => {
  const { horizontal, items } = COVERS[index];
  const position = horizontal ? POSITION.horizontal : POSITION.vertical;

  return (
    <div
      aria-hidden
      className="relative h-60 overflow-hidden rounded-[18px] bg-background/60 sm:h-72"
      style={{ backgroundImage: "radial-gradient(ellipse at 50% 110%, hsl(var(--primary) / 0.22), transparent 70%)" }}
    >
      {items.map((id, i) => (
        <img
          key={id}
          src={driveThumb(id)}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 m-auto rounded-xl border border-white/15 bg-surface object-cover shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out ${
            horizontal ? "aspect-video w-[62%] max-w-[340px]" : "aspect-[9/16] h-[86%]"
          } ${position[i]} ${i === 1 ? "" : "brightness-75"}`}
        />
      ))}
    </div>
  );
};

export default ServiceCovers;
