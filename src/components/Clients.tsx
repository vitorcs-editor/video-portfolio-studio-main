import { useLang } from "@/lib/lang";
import type { VideoCategory } from "@/data/portfolio";

interface ClientLogo {
  name: string;
  logo: string;
  clientId: string;
  category: VideoCategory;
  /** Altura do logo, quando ele já traz o nome escrito (não repete ao lado). */
  wordmark?: string;
  /** Arquivo com borda vazia em volta: amplia para igualar aos outros. */
  zoom?: boolean;
}

const LOGOS: ClientLogo[] = [
  { name: "BB Seguros", logo: "/icons/bb-seguros.webp", clientId: "bb_seguros", category: "ads" },
  { name: "Koin", logo: "/icons/koin-logo.png", clientId: "koin", category: "ads", wordmark: "h-9 lg:h-8 xl:h-10" },
  { name: "Nestlé Professional", logo: "/icons/nestle-professional.webp", clientId: "nestle_professional", category: "social", wordmark: "h-12 lg:h-11 xl:h-14" },
  { name: "1pra1.bet", logo: "/icons/1pra1.png", clientId: "1pra1_ads", category: "ads" },
  { name: "Group Phoenix", logo: "/icons/groupphoenix.png", clientId: "fenix_vsl", category: "vsl" },
  { name: "Cruzeiro Basquete", logo: "/icons/cruzeiro-basquete.webp", clientId: "cruzeiro_basquete", category: "social", zoom: true },
  { name: "Projeto Draft", logo: "/icons/draft-logo.png", clientId: "projeto_draft", category: "social", wordmark: "h-6 xl:h-7" },
];

const selectClient = (logo: ClientLogo) =>
  window.dispatchEvent(new CustomEvent("selectClient", { detail: { category: logo.category, client: logo.clientId } }));

// Logos soltas em uma linha, todas visíveis; clicar leva aos vídeos daquela marca
const Clients = () => {
  const { t } = useLang();

  return (
    <section aria-label={t.hero.clients} className="relative pt-10 sm:pt-12">
      <div className="container">
        <p className="text-center text-sm text-muted-foreground">{t.about.clientsLabel}</p>
        <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-9 gap-y-7 border-b border-white/10 pb-12 sm:gap-x-12 lg:max-w-none lg:flex-nowrap lg:justify-between lg:gap-x-4 lg:pb-14">
          {LOGOS.map((logo) => (
            <li key={logo.name}>
              <button
                onClick={() => selectClient(logo)}
                aria-label={logo.name}
                className="flex h-14 items-center gap-2.5 whitespace-nowrap text-base font-semibold tracking-tight transition-opacity duration-300 hover:opacity-70 lg:text-[13px] xl:gap-3 xl:text-[17px]"
              >
                <img
                  src={logo.logo}
                  alt=""
                  className={`w-auto object-contain ${logo.zoom ? "scale-[1.6]" : ""} ${logo.wordmark ?? "h-10 lg:h-8 xl:h-11"}`}
                />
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
