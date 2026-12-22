import React, { createContext, useContext, useEffect, useState } from 'react';
import type { VideoCategory } from '@/data/portfolio';

export type Lang = 'PT-BR' | 'EN-US' | 'EN-UK' | 'ES';

// Valor do atributo <html lang> para cada idioma
const HTML_LANG: Record<Lang, string> = {
  'PT-BR': 'pt-BR',
  'EN-US': 'en-US',
  'EN-UK': 'en-GB',
  'ES': 'es',
};

type Item = { title: string; desc: string };
type Service = { title: string; desc: string; formats: string };

interface T {
  navbar: { projects: string; services: string; about: string; requestBudget: string; languages: string; backToTop: string; openMenu: string; };
  hero: {
    role: string; available: string; viewWork: string; highlights: string; prev: string; next: string;
    headline: string; headlineAccent: string; pitch: string; ctaNote: string; clients: string;
    toolsLabel: string;
    stats: { label: string; items: { value: string; label: string; }[]; };
  };
  portfolio: {
    label: string; title: string; titleAccent: string; description: string;
    allClients: string; allFormats: string; videosCount: string; filterLabel: string;
    yourBrand: string; yourBrandCta: string; prev: string; next: string;
    categories: Record<VideoCategory, string>;
  };
  services: { label: string; title: string; titleAccent: string; cta: string; items: Service[]; };
  about: { label: string; title: string; titleAccent: string; photoAlt: string; bio: string; clientsLabel: string; processLabel: string; process: Item[]; };
  budget: {
    ready: string; letsCreate: string; description: string;
    name: string; namePlaceholder: string; email: string; emailPlaceholder: string;
    briefing: string; briefingPlaceholder: string; reference: string; referencePlaceholder: string;
    requestNow: string; toastTitle: string; toastDesc: string; response24h: string; freeBudget: string;
  };
  contact: { label: string; title: string; titleAccent: string; description: string; whatsapp: string; };
  footer: { tagline: string; rights: string; };
  common: { close: string; openHd: string; };
  intro: { skip: string; loading: string; };
  notFound: { message: string; back: string; };
  maintenance: { label: string; title: string; titleAccent: string; description: string; whatsapp: string; email: string; social: string; };
  seo: { title: string; description: string; keywords: string; };
}

const PT_BR: T = {
  navbar: {
    projects: "Projetos",
    services: "Serviços",
    about: "Sobre",
    requestBudget: "Solicitar Orçamento",
    languages: "Idiomas",
    backToTop: "Voltar ao início",
    openMenu: "Abrir menu",
  },
  hero: {
    role: "Editor de Vídeo Sênior",
    available: "Disponível para novos projetos",
    viewWork: "Ver Trabalhos",
    highlights: "Destaques",
    prev: "Anterior",
    next: "Próximo",
    headline: "Do material bruto ",
    headlineAccent: "ao vídeo que vende.",
    pitch: "Edito ads, reels e VSLs para marcas como Nestlé Professional, BB\u00a0Seguros e Koin.",
    ctaNote: "Resposta em até 24h",
    clients: "Clientes",
    toolsLabel: "Ferramentas & IA",
    stats: {
      label: "Números",
      items: [
        { value: "10M+", label: "Views geradas" },
        { value: "4+", label: "Anos de experiência" },
        { value: "50+", label: "Projetos entregues" },
        { value: "20+", label: "Clientes atendidos" },
      ],
    },
  },
  portfolio: {
    label: "Portfólio",
    title: "Já passou ",
    titleAccent: "pelo meu corte.",
    description: "Toque em qualquer vídeo para assistir.",
    allClients: "Todos",
    yourBrand: "Pode ser você",
    yourBrandCta: "Pedir orçamento",
    allFormats: "Todos os formatos",
    videosCount: "vídeos",
    filterLabel: "Filtrar por cliente",
    prev: "Vídeos anteriores",
    next: "Próximos vídeos",
    categories: { igaming: "iGaming", vsl: "VSL", motion: "Motion & IA", ads: "Ads & Performance", social: "Social Media" },
  },
  services: {
    label: "Serviços",
    title: "O que eu ",
    titleAccent: "edito.",
    cta: "Pedir orçamento",
    items: [
      { title: "Ads para tráfego pago", desc: "Gancho nos primeiros segundos e várias versões para você testar.", formats: "Meta · TikTok · YouTube" },
      { title: "Reels e social media", desc: "Corte com ritmo, legenda dinâmica e o tom da marca.", formats: "Reels · TikTok · Shorts" },
      { title: "VSL", desc: "Edição que segura a atenção até a oferta.", formats: "Página de vendas · Lançamento" },
      { title: "Motion e IA", desc: "Personagens, cenas e animações com acabamento de produtora.", formats: "After Effects · Higgsfield · ElevenLabs" },
    ],
  },
  about: {
    label: "Sobre",
    title: "Prazer, ",
    titleAccent: "sou o Vitor.",
    photoAlt: "Vitor Carvalho, editor de vídeo",
    bio: "Há mais de 4 anos eu vivo de edição de vídeo. Penso cada corte pelo que ele precisa fazer: parar o scroll, prender até o fim ou vender.",
    clientsLabel: "Marcas com quem trabalho",
    processLabel: "Como eu trabalho",
    process: [
      { title: "Briefing", desc: "Você me conta o objetivo e manda o material bruto e as referências." },
      { title: "Primeiro corte", desc: "Eu monto a primeira versão completa: ritmo, legendas, trilha e cor." },
      { title: "Ajustes", desc: "Você comenta e eu ajusto até o vídeo ficar do jeito certo." },
      { title: "Entrega", desc: "Arquivo final no formato de cada plataforma, pronto para subir." },
    ],
  },
  budget: {
    ready: "Pronto para começar?",
    letsCreate: "Me conta do seu vídeo",
    description: "Respondo em até 24h com um orçamento.",
    name: "Nome",
    namePlaceholder: "Seu nome",
    email: "E-mail",
    emailPlaceholder: "seu@email.com",
    briefing: "Briefing rápido",
    briefingPlaceholder: "Conte um pouco sobre o objetivo do seu vídeo...",
    reference: "Referência visual (opcional)",
    referencePlaceholder: "Cole um link do YouTube ou Drive...",
    requestNow: "Solicitar agora",
    toastTitle: "Quase lá!",
    toastDesc: "Você será direcionado ao WhatsApp para continuar.",
    response24h: "Resposta em 24h",
    freeBudget: "Orçamento gratuito",
  },
  contact: {
    label: "Contato",
    title: "Tem um vídeo ",
    titleAccent: "pra editar?",
    description: "Me manda o briefing. Respondo em até 24h.",
    whatsapp: "Ou chame no WhatsApp",
  },
  footer: {
    tagline: "Editor de vídeo · Ads · Reels · VSL · Motion",
    rights: "Todos os direitos reservados.",
  },
  common: { close: "Fechar", openHd: "Abrir no Google Drive em alta qualidade" },
  intro: { skip: "Pular", loading: "Carregando" },
  notFound: { message: "Página não encontrada", back: "Voltar para o início" },
  maintenance: {
    label: "Voltamos em breve",
    title: "Site em",
    titleAccent: "manutenção.",
    description: "Para orçamentos e contato, fale comigo direto:",
    whatsapp: "Chamar no WhatsApp",
    email: "Enviar e-mail",
    social: "Também estou por aqui",
  },
  seo: {
    title: "Vitor Carvalho | Editor de Vídeo Profissional",
    description: "Edição de ads, reels, VSL e motion para marcas como Nestlé Professional, BB Seguros e Koin. Orçamento em até 24h.",
    keywords: "editor de vídeo, edição de vídeo, VSL, video sales letter, ads, anúncios, reels, tiktok, youtube, premiere, after effects",
  },
};

const EN_US: T = {
  navbar: {
    projects: "Projects",
    services: "Services",
    about: "About",
    requestBudget: "Request a Quote",
    languages: "Languages",
    backToTop: "Back to top",
    openMenu: "Open menu",
  },
  hero: {
    role: "Senior Video Editor",
    available: "Available for new projects",
    viewWork: "View Work",
    highlights: "Highlights",
    prev: "Previous",
    next: "Next",
    headline: "From raw footage ",
    headlineAccent: "to videos that sell.",
    pitch: "I edit ads, reels and VSLs for brands like Nestlé Professional, BB\u00a0Seguros and Koin.",
    ctaNote: "Reply within 24h",
    clients: "Clients",
    toolsLabel: "Tools & AI",
    stats: {
      label: "Numbers",
      items: [
        { value: "10M+", label: "Views generated" },
        { value: "4+", label: "Years of experience" },
        { value: "50+", label: "Projects delivered" },
        { value: "20+", label: "Clients served" },
      ],
    },
  },
  portfolio: {
    label: "Portfolio",
    title: "They made ",
    titleAccent: "my cut.",
    description: "Tap any video to watch it.",
    allClients: "All",
    yourBrand: "This could be you",
    yourBrandCta: "Get a quote",
    allFormats: "All formats",
    videosCount: "videos",
    filterLabel: "Filter by client",
    prev: "Previous videos",
    next: "Next videos",
    categories: { igaming: "iGaming", vsl: "VSL", motion: "Motion & AI", ads: "Ads & Performance", social: "Social Media" },
  },
  services: {
    label: "Services",
    title: "What I ",
    titleAccent: "edit.",
    cta: "Get a quote",
    items: [
      { title: "Paid traffic ads", desc: "A hook in the first seconds and multiple versions for you to test.", formats: "Meta · TikTok · YouTube" },
      { title: "Reels and social media", desc: "Paced cuts, dynamic captions and the brand's voice.", formats: "Reels · TikTok · Shorts" },
      { title: "VSL", desc: "Editing that holds attention until the offer.", formats: "Sales page · Launch" },
      { title: "Motion and AI", desc: "Characters, scenes and animations with a studio finish.", formats: "After Effects · Higgsfield · ElevenLabs" },
    ],
  },
  about: {
    label: "About",
    title: "Nice to meet you, ",
    titleAccent: "I'm Vitor.",
    photoAlt: "Vitor Carvalho, video editor",
    bio: "I've been making a living from video editing for over 4 years. I think about every cut in terms of what it needs to do: stop the scroll, hold attention to the end, or sell.",
    clientsLabel: "Brands I work with",
    processLabel: "How I work",
    process: [
      { title: "Briefing", desc: "You tell me the goal and send the raw footage and references." },
      { title: "First cut", desc: "I put together a complete first version: pacing, captions, music and color." },
      { title: "Revisions", desc: "You leave comments and I adjust until the video is right." },
      { title: "Delivery", desc: "Final file in the right format for each platform, ready to upload." },
    ],
  },
  budget: {
    ready: "Ready to start?",
    letsCreate: "Tell me about your video",
    description: "I'll reply within 24h with a quote.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "E-mail",
    emailPlaceholder: "your@email.com",
    briefing: "Quick briefing",
    briefingPlaceholder: "Tell me a little about the goal of your video...",
    reference: "Visual reference (optional)",
    referencePlaceholder: "Paste a YouTube or Drive link...",
    requestNow: "Request now",
    toastTitle: "Almost there!",
    toastDesc: "You will be redirected to WhatsApp with all the details.",
    response24h: "Response in 24h",
    freeBudget: "Free quote",
  },
  contact: {
    label: "Contact",
    title: "Got a video ",
    titleAccent: "to edit?",
    description: "Send me the brief. I'll reply within 24h.",
    whatsapp: "Or message me on WhatsApp",
  },
  footer: {
    tagline: "Video editor · Ads · Reels · VSL · Motion",
    rights: "All rights reserved.",
  },
  common: { close: "Close", openHd: "Open in Google Drive in high quality" },
  intro: { skip: "Skip", loading: "Loading" },
  notFound: { message: "Page not found", back: "Back to home" },
  maintenance: {
    label: "Back soon",
    title: "Site under",
    titleAccent: "maintenance.",
    description: "For quotes and inquiries, contact me directly:",
    whatsapp: "Message on WhatsApp",
    email: "Send an e-mail",
    social: "You can also find me here",
  },
  seo: {
    title: "Vitor Carvalho | Professional Video Editor",
    description: "Ads, reels, VSL and motion editing for brands like Nestlé Professional, BB Seguros and Koin. Quote within 24h.",
    keywords: "video editor, video editing, VSL, video sales letter, ads, advertisements, reels, tiktok, youtube, premiere, after effects",
  },
};

const ES: T = {
  navbar: {
    projects: "Proyectos",
    services: "Servicios",
    about: "Sobre mí",
    requestBudget: "Solicitar Presupuesto",
    languages: "Idiomas",
    backToTop: "Volver al inicio",
    openMenu: "Abrir menú",
  },
  hero: {
    role: "Editor de Video Senior",
    available: "Disponible para nuevos proyectos",
    viewWork: "Ver Trabajos",
    highlights: "Destacados",
    prev: "Anterior",
    next: "Siguiente",
    headline: "Del material en bruto ",
    headlineAccent: "al video que vende.",
    pitch: "Edito ads, reels y VSLs para marcas como Nestlé Professional, BB\u00a0Seguros y Koin.",
    ctaNote: "Respuesta en menos de 24h",
    clients: "Clientes",
    toolsLabel: "Herramientas e IA",
    stats: {
      label: "Números",
      items: [
        { value: "10M+", label: "Views generadas" },
        { value: "4+", label: "Años de experiencia" },
        { value: "50+", label: "Proyectos entregados" },
        { value: "20+", label: "Clientes atendidos" },
      ],
    },
  },
  portfolio: {
    label: "Portafolio",
    title: "Ya pasó ",
    titleAccent: "por mi corte.",
    description: "Toca cualquier video para verlo.",
    allClients: "Todos",
    yourBrand: "Puedes ser tú",
    yourBrandCta: "Pedir presupuesto",
    allFormats: "Todos los formatos",
    videosCount: "videos",
    filterLabel: "Filtrar por cliente",
    prev: "Videos anteriores",
    next: "Siguientes videos",
    categories: { igaming: "iGaming", vsl: "VSL", motion: "Motion & IA", ads: "Ads & Performance", social: "Social Media" },
  },
  services: {
    label: "Servicios",
    title: "Lo que ",
    titleAccent: "edito.",
    cta: "Pedir presupuesto",
    items: [
      { title: "Ads para tráfico pago", desc: "Gancho en los primeros segundos y varias versiones para que pruebes.", formats: "Meta · TikTok · YouTube" },
      { title: "Reels y redes sociales", desc: "Cortes con ritmo, subtítulos dinámicos y el tono de la marca.", formats: "Reels · TikTok · Shorts" },
      { title: "VSL", desc: "Edición que mantiene la atención hasta la oferta.", formats: "Página de ventas · Lanzamiento" },
      { title: "Motion e IA", desc: "Personajes, escenas y animaciones con acabado de productora.", formats: "After Effects · Higgsfield · ElevenLabs" },
    ],
  },
  about: {
    label: "Sobre mí",
    title: "Un gusto, ",
    titleAccent: "soy Vitor.",
    photoAlt: "Vitor Carvalho, editor de video",
    bio: "Desde hace más de 4 años vivo de la edición de video. Pienso cada corte por lo que tiene que hacer: frenar el scroll, retener hasta el final o vender.",
    clientsLabel: "Marcas con las que trabajo",
    processLabel: "Cómo trabajo",
    process: [
      { title: "Briefing", desc: "Me cuentas el objetivo y me envías el material en bruto y las referencias." },
      { title: "Primer corte", desc: "Armo la primera versión completa: ritmo, subtítulos, música y color." },
      { title: "Ajustes", desc: "Comentas y ajusto hasta que el video quede como debe." },
      { title: "Entrega", desc: "Archivo final en el formato de cada plataforma, listo para subir." },
    ],
  },
  budget: {
    ready: "¿Listo para comenzar?",
    letsCreate: "Cuéntame de tu video",
    description: "Respondo en menos de 24h con un presupuesto.",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "E-mail",
    emailPlaceholder: "tu@email.com",
    briefing: "Briefing rápido",
    briefingPlaceholder: "Cuéntame un poco sobre el objetivo de tu video...",
    reference: "Referencia visual (opcional)",
    referencePlaceholder: "Pega un enlace de YouTube o Drive...",
    requestNow: "Solicitar ahora",
    toastTitle: "¡Ya casi!",
    toastDesc: "Serás redirigido a WhatsApp con todos los detalles.",
    response24h: "Respuesta en 24h",
    freeBudget: "Presupuesto gratuito",
  },
  contact: {
    label: "Contacto",
    title: "¿Tienes un video ",
    titleAccent: "para editar?",
    description: "Envíame el briefing. Respondo en menos de 24h.",
    whatsapp: "O escríbeme por WhatsApp",
  },
  footer: {
    tagline: "Editor de video · Ads · Reels · VSL · Motion",
    rights: "Todos los derechos reservados.",
  },
  common: { close: "Cerrar", openHd: "Abrir en Google Drive en alta calidad" },
  intro: { skip: "Saltar", loading: "Cargando" },
  notFound: { message: "Página no encontrada", back: "Volver al inicio" },
  maintenance: {
    label: "Volvemos pronto",
    title: "Sitio en",
    titleAccent: "mantenimiento.",
    description: "Para presupuestos y contacto, escríbeme directamente:",
    whatsapp: "Escribir por WhatsApp",
    email: "Enviar e-mail",
    social: "También estoy aquí",
  },
  seo: {
    title: "Vitor Carvalho | Editor de Video Profesional",
    description: "Edición de ads, reels, VSL y motion para marcas como Nestlé Professional, BB Seguros y Koin. Presupuesto en menos de 24h.",
    keywords: "editor de video, edición de video, VSL, video sales letter, ads, anuncios, reels, tiktok, youtube, premiere, after effects",
  },
};

// EN-UK usa os mesmos textos do EN-US
const translations: Record<Lang, T> = { 'PT-BR': PT_BR, 'EN-US': EN_US, 'EN-UK': EN_US, 'ES': ES };

interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: T;
}

const LangContext = createContext<LangContextType | null>(null);

const getSavedLang = (): Lang => {
  try {
    const saved = localStorage.getItem('app-language');
    if (saved && saved in translations) return saved as Lang;
  } catch { /* ignore */ }
  return 'PT-BR';
};

export const LangProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(getSavedLang);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    try { localStorage.setItem('app-language', newLang); } catch { /* ignore */ }
  };

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
};
