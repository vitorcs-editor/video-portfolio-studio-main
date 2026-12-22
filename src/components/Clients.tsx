import { useLang } from "@/lib/lang";
import type { VideoCategory } from "@/data/portfolio";

interface ClientLogo {
  name: string;
  logo: string;
  clientId: string;
  category: VideoCategory;
  /** Altura do logo, quando ele já traz o nome escrito (não repete ao lado). */
  wordmark?: string;
}

const LOGOS: ClientLogo[] = [
  { name: "1pra1.bet", logo: "/icons/1pra1.png", clientId: "1pra1_ads", category: "ads" },
  { name: "BB Seguros", logo: "/icons/bb-seguros.webp", clientId: "bb_seguros", category: "ads" },
  { name: "Koin", logo: "/icons/koin-logo.png", clientId: "koin", category: "ads", wordmark: "h-8" },
  { name: "Nestlé Professional", logo: "/icons/nestle-professional.webp", clientId: "nestle_professional", category: "social", wordmark: "h-12" },
  { name: "Projeto Draft", logo: "/icons/draft-logo.png", clientId: "projeto_draft", category: "social", wordmark: "h-6" },
  { name: "Cruzeiro Basquete", logo: "/icons/cruzeiro-basquete.webp", clientId: "cruzeiro_basquete", category: "social" },
  { name: "Group Phoenix", logo: "/icons/groupphoenix.png", clientId: "fenix_vsl", category: "vsl" },
];

const selectClient = (logo: ClientLogo) =>
  window.dispatchEvent(new CustomEvent("selectClient", { detail: { category: logo.category, client: logo.clientId } }));

// Faixa de logos de clientes rolando sem parar; clicar leva ao portfólio filtrado
const Clients = () => {
  const { t } = useLang();
  const track = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <section aria-label={t.hero.clients} className="relative pb-10 pt-8 sm:pb-14">
      <p className="mb-7 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {t.about.clientsLabel}
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {track.map((logo, i) => (
            <li key={i} aria-hidden={i >= LOGOS.length} className="px-7 sm:px-10">
              <button
                onClick={() => selectClient(logo)}
                tabIndex={i >= LOGOS.length ? -1 : 0}
                aria-label={logo.name}
                className="flex h-14 items-center gap-3 text-xl font-semibold tracking-tight text-foreground opacity-90 transition-opacity hover:opacity-100"
              >
                <img src={logo.logo} alt="" className={`w-auto object-contain ${logo.wordmark ?? "h-10"}`} />
                {!logo.wordmark && logo.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Clients;
