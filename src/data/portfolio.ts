// Dados do portfólio — para adicionar um vídeo, basta incluir uma linha em `videos`.
// Os arquivos do Google Drive precisam estar compartilhados como "Qualquer pessoa com o link".

export type VideoCategory = "igaming" | "vsl" | "motion" | "ads" | "social";

export const CATEGORIES: VideoCategory[] = ["ads", "social", "motion", "vsl"];

export interface Client {
  id: string;
  name: string;
  logo: string;
  niche: VideoCategory;
  /** Oculto do site: os vídeos continuam salvos aqui, mas não aparecem. */
  hidden?: boolean;
}

export interface Video {
  clientId: string;
  /** ID do arquivo no Google Drive (trecho entre /d/ e /view no link). */
  driveId: string;
  /** Duração em segundos, mostrada no card. */
  duration?: number;
  /** Título opcional mostrado no card; sem ele, o card mostra a categoria. */
  title?: string;
  /** Thumbnail local opcional; sem ela, usa a thumbnail gerada pelo Drive. */
  thumbnail?: string;
  /** Vídeos são verticais (9:16) por padrão. */
  horizontal?: boolean;
}

const allClients: Client[] = [
  { id: "1pra1_ads", name: "1pra1.bet", niche: "ads", logo: "/icons/1pra1.png" },
  { id: "1pra1_social", name: "1pra1.bet", niche: "social", logo: "/icons/1pra1.png" },
  { id: "1pra1_motion", name: "1pra1.bet", niche: "motion", logo: "/icons/1pra1.png" },
  { id: "bb_seguros", name: "BB Seguros", niche: "ads", logo: "/icons/bb-seguros.webp" },
  { id: "koin", name: "Koin", niche: "ads", logo: "/icons/koin.webp" },
  { id: "nestle_professional", name: "Nestlé Professional", niche: "social", logo: "/icons/nestle-professional.webp" },
  { id: "projeto_draft", name: "Projeto Draft", niche: "social", logo: "/icons/projeto-draft.webp" },
  { id: "cruzeiro_basquete", name: "Cruzeiro Basquete", niche: "social", logo: "/icons/cruzeiro-basquete.webp" },
  { id: "fenix_vsl", name: "Group Phoenix", niche: "vsl", logo: "/icons/groupphoenix.png" },
  { id: "fenix_ads", name: "Group Phoenix", niche: "ads", logo: "/icons/groupphoenix.png", hidden: true },
];

const allVideos: Video[] = [
  // 1pra1 — Ads
  { clientId: "1pra1_ads", driveId: "1pHYw6MhIjLjMQ7r1eh_IUTCIREgz0n5c", duration: 27 },
  { clientId: "1pra1_ads", driveId: "1ELf7fu0qj4_xHcOJo72rK3rANx8h5wtY", duration: 30 },
  { clientId: "1pra1_ads", driveId: "1um8aCN3pu5Svw3RB_LGmH-APNSYpOnfu", duration: 42 },
  { clientId: "1pra1_ads", driveId: "1QpYqAHDvUakiSsuKpteGQNdCubBiMud9", duration: 37, title: "Como funciona o cashback" },
  { clientId: "1pra1_ads", driveId: "11cOzeVxT6bjRIS45iumhwi4rTRjxp_lu", duration: 42, title: "Presta atenção nisso aqui" },
  { clientId: "1pra1_ads", driveId: "1_0WR_S4n_HTl7pzm8ySddEGlZFzu7BDP", duration: 14, title: "Jogo seguro" },
  { clientId: "1pra1_ads", driveId: "1tjmk_00xzc3Ir7zv9w0MXqMn09kg9DhG", duration: 46 },
  { clientId: "1pra1_ads", driveId: "16y5EnNgXkPSc0I5aYkd7U01MrgUSxu1K", duration: 20, title: "Configure seus limites 02" },
  { clientId: "1pra1_ads", driveId: "1nRC8tvAscpix6ViLyTPU5AIGKyPxCDam", duration: 25, title: "Configure seus limites 01" },
  { clientId: "1pra1_ads", driveId: "1XrEg1Va6E3r2jjdFVri4Edp52rCta1iu", duration: 22 },
  { clientId: "1pra1_ads", driveId: "1_zErpS3SpVpt4K-pkYtilPeVdbL5k-8h", duration: 23 },
  { clientId: "1pra1_ads", driveId: "1EHqR9VxJ-khoo8EBaFueNX0dWppkWd6l", duration: 25, title: "Fortune Rabbit 01" },
  { clientId: "1pra1_ads", driveId: "1fY7cZM1YcVjO-9erLSJqXLe6fGperiyj", duration: 20, title: "Fortune Rabbit 02" },
  { clientId: "1pra1_ads", driveId: "1oEQqdNqaz1n5hh-m5YFIpyxJyLgjvWn5", duration: 29, title: "Benefícios" },
  { clientId: "1pra1_ads", driveId: "1cv5ml66wEMEC_qeguuh6dw6bEXHC-wok", duration: 17, title: "Saque instantâneo" },
  // 1pra1 — Reels (Social)
  { clientId: "1pra1_social", driveId: "1bQs6GjbMQ3-oJxSfkjT-8_fOSO6ibEq1", duration: 31, title: "Cashback com Toninho" },
  { clientId: "1pra1_social", driveId: "1O8VTqaB76dF34zqlTkjnQxtgRV8Hj5Eh", duration: 27, title: "Barril de prêmios" },
  { clientId: "1pra1_social", driveId: "1D-ifCcfbFp-XZxYQBU8hs_xYKUXSeG3u", duration: 22, title: "Torneios diários" },
  { clientId: "1pra1_social", driveId: "1b9pn36kdwwIdCT5g8qdHNnu8sFXTdlhh", duration: 45, title: "Reels premiado" },
  { clientId: "1pra1_social", driveId: "1VuSl_6uUH7bHtXF44-eZArqdYqVWYoYf", duration: 25, title: "Saque rápido" },
  { clientId: "1pra1_social", driveId: "16OW1ycRO3PizPtCbBoXz9xfnANKXZmao", duration: 29, title: "Torneio dos campeões 02" },
  { clientId: "1pra1_social", driveId: "1wXrECXjjdLiMUnz6RF9zPyr__8CjTES8", duration: 33, title: "Torneio dos campeões 01" },
  { clientId: "1pra1_social", driveId: "1uchzG5LjbWlwCxS2r7EKOKKiIgOG1luM", duration: 26, title: "Seja no CS" },
  { clientId: "1pra1_social", driveId: "19adv_nU2pJR4klVyJ7FZqXpLcUzhcJrZ", duration: 27 },
  { clientId: "1pra1_social", driveId: "1jGv35WaIif9wdvGtSOwvNocsuobBwH9q", duration: 26 },
  { clientId: "1pra1_social", driveId: "1v0UIUr9J1pUc07tbIyQh03wbyNWMu2P9", duration: 20 },
  { clientId: "1pra1_social", driveId: "1P8KrOuwfs-TEM8SSNtGn0d2mtqQJTK0h", duration: 32, title: "Cadastro" },
  { clientId: "1pra1_social", driveId: "1LJQGecsdYo72Y9nGSrUavfwjvDCspUeA", duration: 20, title: "Ligação" },
  { clientId: "1pra1_social", driveId: "1DG7z6-o97jGl14MN_-FXcHGiMde1KOjj", duration: 47, title: "Jogo do Brasil" },
  { clientId: "1pra1_social", driveId: "1xcXMLeS9hGQiQXXKKAl35ocIgw0Fyann", duration: 58, title: "Esse vídeo é para você" },
  { clientId: "1pra1_social", driveId: "1Ml8Pm9mgR7zf9XNzWxb9fdk1BvmQmJYt", duration: 48, title: "Domingo premiado" },
  // Projeto Draft (Social)
  { clientId: "projeto_draft", driveId: "1-Csg49jsQEn3kgNnM3dDtiF5iUneCror", duration: 225, title: "COP30", thumbnail: "/thumbs/projeto-draft.webp" },
  // Cruzeiro Basquete (Social)
  { clientId: "cruzeiro_basquete", driveId: "1ZxVeqmWX8xQPZpBnmlsk5TQdzb-RiYQ4", duration: 37, title: "Basquete de gigantes", thumbnail: "/thumbs/cruzeiro-cabe-dentro.webp" },
  { clientId: "cruzeiro_basquete", driveId: "1_f5PEY0zbC5KL1maHQRjcuaGke2L-Xat", duration: 60, title: "Desafio da cesta" },
  { clientId: "cruzeiro_basquete", driveId: "1D4z_d_od0DOlSOB_fOQPLy4qG6nbJKGv", duration: 46, title: "O importante é curtir o jogo" },
  // 1pra1 — IA (Motion & IA)
  { clientId: "1pra1_motion", driveId: "1uchzG5LjbWlwCxS2r7EKOKKiIgOG1luM", duration: 26, title: "Seja no CS", thumbnail: "/thumbs/1pra1-seja-no-cs.webp" }, // "Seja no CS" (IA) — em destaque
  { clientId: "1pra1_motion", driveId: "1vtuwD7adlTv9xoFP_Zh0C7tMn2Epx3k5", duration: 16, title: "No controle" },
  { clientId: "1pra1_motion", driveId: "1O4gxYyRAxqIAXvbgfLdabFOjBqcVBOC0", duration: 26 },
  { clientId: "1pra1_motion", driveId: "1LVVxEmrP-N28X_w_Zgz7dNJc5QXRpfru", duration: 14, title: "Institucional Avaí" },
  { clientId: "1pra1_motion", driveId: "1hL_3fUWbj6j30kDvCHoTeXv4xVuMKccB", duration: 28 },
  { clientId: "1pra1_motion", driveId: "1wKL444N8Z8l-OWg6YWuT14Ze2sQ1SU4s", duration: 22, title: "Chegou para você" },
  { clientId: "1pra1_motion", driveId: "1Edysa86y2-6eH8TRxsMVl67bwIpLD-sG", duration: 16, title: "Faltam 3 dias" },
  { clientId: "1pra1_motion", driveId: "19AJawFwaNoRQqdJNqJNtwGwJjU_OGDZZ", duration: 21 },
  // Group Phoenix — Ads
  { clientId: "fenix_ads", driveId: "1TgrFFP5ZlXtpNSYqABnTe9ndQxET7UkK", duration: 154 },
  { clientId: "fenix_ads", driveId: "1m9uZo4uOpZo1T-bZqYM3IcLSJx_LrdUY", duration: 217 },
  { clientId: "fenix_ads", driveId: "1smgrFA_9xXI080-lvdlGVheH4Z1ia_Rc", duration: 94 },
  { clientId: "fenix_ads", driveId: "1XvK-xYaoNu5SKAmEnfDRTWnEPEwScr2H", duration: 74 },
  { clientId: "fenix_ads", driveId: "1jzenXppKRixkmfZ2ArKsEg-Kn2-Yhxbr", duration: 129 },
  // BB Seguros
  { clientId: "bb_seguros", driveId: "1oeS_7MTQwSI2rxLhFlcSMO7e75-cXYlB", duration: 37, title: "Autocuidado merece espaço" },
  { clientId: "bb_seguros", driveId: "1Ing_b82txzwk4fk2QZ6CplulxPlwcfNw", duration: 49, title: "POV: preguiça do treino" },
  { clientId: "bb_seguros", driveId: "1RNyaMTXxTsb53JGa_2tBo_7QOjwOnvty", duration: 35, title: "Contas, trabalho e planos" },
  { clientId: "bb_seguros", driveId: "14o9-i23r5wdKnw_zpZLMdEUMyNCUkSke", duration: 28, title: "Não se esqueça de você" },
  { clientId: "bb_seguros", driveId: "1T14SDaks-UOHwkc_DNUeuPQjNI1nqB_W", duration: 47, title: "Seguro pra Vida: Dr. Isaias 01" },
  { clientId: "bb_seguros", driveId: "1LXsriz7c92_0FxYhaSyhxsaq62h9ygvY", duration: 44, title: "Seguro pra Vida: Dr. Isaias 02" },
  // Koin
  { clientId: "koin", driveId: "1Ewfs8RCC906IHI4tvh3w3lCVow9wQ59E", duration: 28, title: "Carrinho abandonado" },
  { clientId: "koin", driveId: "1CQW8pJJp7XLzWUZ6FmT0edzOr67qtQkp", duration: 28, title: "Cartão comprometido" },
  { clientId: "koin", driveId: "1ak6Ec4HMuhhFFmub0-03h-261hFPMDmv", duration: 23, title: "Organização financeira" },
  { clientId: "koin", driveId: "1CxfqTSIQfVFsW-pqym2Gr0-7S25FwP5I", duration: 30, title: "Presentes de fim de ano", horizontal: true },
  { clientId: "koin", driveId: "1wytZT1g0wjKw9_XLupm9UN2PnWWem1Fx", duration: 29, title: "Começo do ano", horizontal: true },
  { clientId: "koin", driveId: "1Ahofz9YefzvefwnGUGihGP8ZmifXdqJU", duration: 45, title: "Passo a passo no app", horizontal: true },
  // Nestlé Professional
  { clientId: "nestle_professional", driveId: "1KhjX2HPebI50y_N0YLtFetSZhVAYR1Ul", duration: 44, title: "Cookie KitKat" },
  // Group Phoenix — VSL
  { clientId: "fenix_vsl", driveId: "1gg-GRNMkCxSu_7qUPBuQlqSn6lgZhZES", duration: 240 },
  { clientId: "fenix_vsl", driveId: "1PT9uiNzHya0hSFDnudbEYkQkocyjq_gk", duration: 221 },
  { clientId: "fenix_vsl", driveId: "11noURsC5U0aEh5ayDTJip8ZoDbby2vHh", duration: 352, horizontal: true },
  { clientId: "fenix_vsl", driveId: "1ImRRGbxwR2jbeDMBsm9r9F-hY8X74kIR", duration: 118, horizontal: true },
  { clientId: "fenix_vsl", driveId: "17xlLvnC6nxgJPbOWgaQzG7MGxoO-V-Qo", duration: 156, horizontal: true },
  { clientId: "fenix_vsl", driveId: "1ajRCjQIdHr6go0QiNggCx9XpU2qdRqtI", duration: 174, horizontal: true },
];

// Só o que aparece no site (sem clientes ocultos)
export const clients = allClients.filter((c) => !c.hidden);
const visibleIds = new Set(clients.map((c) => c.id));
// Vídeos com "COLAR_ID" ainda não têm link do Drive: ficam fora do site até receberem o ID
export const videos = allVideos.filter((v) => visibleIds.has(v.clientId) && !v.driveId.startsWith("COLAR_ID"));

export const clientById = (id: string) => clients.find((c) => c.id === id);

// Cor de cada marca ("matiz saturação luz"), usada como luz fraca no painel
const BRAND_COLORS: Record<string, string> = {
  "1pra1.bet": "174 90% 45%",
  "BB Seguros": "57 100% 50%",
  "Koin": "137 85% 46%",
  "Nestlé Professional": "356 80% 50%",
  "Projeto Draft": "90 45% 50%",
  "Cruzeiro Basquete": "222 90% 55%",
  "Group Phoenix": "24 95% 53%",
};

export interface Brand {
  name: string;
  logo: string;
  color: string;
  categories: VideoCategory[];
  videos: Video[];
}

export const videoCategory = (video: Video) => clientById(video.clientId)?.niche ?? "ads";

// Ordem das marcas no site; as que não estiverem aqui vão para o fim
const BRAND_ORDER = ["BB Seguros", "Koin", "1pra1.bet", "Group Phoenix", "Nestlé Professional", "Cruzeiro Basquete", "Projeto Draft"];
const brandRank = (name: string) => (BRAND_ORDER.includes(name) ? BRAND_ORDER.indexOf(name) : BRAND_ORDER.length);

// Um painel por marca (junta "1pra1_ads", "1pra1_social"...). O mesmo arquivo em
// duas categorias conta uma vez.
export const brands: Brand[] = [...new Set(clients.map((c) => c.name))]
  .map((name) => {
    // Vídeos com título abrem o painel; os sem título vão para o fim
    const own = videos
      .filter((v) => clientById(v.clientId)?.name === name)
      .sort((a, b) => Number(!a.title) - Number(!b.title));
    return {
      name,
      logo: clients.find((c) => c.name === name)?.logo ?? "",
      color: BRAND_COLORS[name] ?? "191 100% 47%",
      categories: CATEGORIES.filter((cat) => own.some((v) => videoCategory(v) === cat)),
      videos: own,
    };
  })
  .filter((brand) => brand.videos.length > 0)
  .sort((a, b) => brandRank(a.name) - brandRank(b.name));

const uniqueByFile = (list: Video[]) => list.filter((v, i) => list.findIndex((o) => o.driveId === v.driveId) === i);

/** Vídeos da marca; sem categoria, alterna entre os formatos para variar o trilho. */
export const brandVideos = (brand: Brand, category?: VideoCategory): Video[] => {
  if (category) return brand.videos.filter((v) => videoCategory(v) === category);
  const queues = brand.categories.map((cat) => brand.videos.filter((v) => videoCategory(v) === cat));
  const longest = Math.max(0, ...queues.map((q) => q.length));
  return uniqueByFile(Array.from({ length: longest }, (_, i) => queues.flatMap((q) => q[i] ?? [])).flat());
};

// Player do Google Drive.
export const driveEmbed = (fileId: string) => `https://drive.google.com/file/d/${fileId}/preview`;

// Thumbnail do Google Drive — 600px basta para os cards do grid.
export const driveThumb = (fileId: string) => `https://drive.google.com/thumbnail?id=${fileId}&sz=w600`;
