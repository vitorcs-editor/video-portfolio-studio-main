import type { CSSProperties } from "react";

// Fundo limpo: cor lisa, duas luzes grandes que passeiam devagar e granulado fino.
const GlobalBackground = () => {
  return (
    <div className="gb-root pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background">
      <style>{`
        /* Oculta o fundo enquanto um modal está aberto, para o navegador não
           recalcular o desfoque sobre algo em movimento */
        body.modal-open .gb-root { display: none; }
        @keyframes light-drift {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to   { transform: translate3d(var(--mx), var(--my), 0) scale(1.2); }
        }
        .gb-light {
          position: absolute;
          width: max(80vw, 700px);
          height: max(80vw, 700px);
          background: radial-gradient(closest-side, hsl(var(--light)), transparent);
          animation: light-drift var(--t) ease-in-out infinite alternate;
        }
      `}</style>

      {/* São degradês, não blur: só o transform anima, então ficam na GPU */}
      <div className="gb-light" style={{ top: "-30vh", right: "-20vw", "--light": "var(--primary) / 0.09", "--mx": "-16vw", "--my": "18vh", "--t": "26s" } as CSSProperties} />
      <div className="gb-light" style={{ bottom: "-40vh", left: "-25vw", "--light": "var(--accent) / 0.17", "--mx": "18vw", "--my": "-16vh", "--t": "34s" } as CSSProperties} />

      {/* Granulado fino: evita as faixas do degradê escuro */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")` }}
      />
    </div>
  );
};

export default GlobalBackground;
