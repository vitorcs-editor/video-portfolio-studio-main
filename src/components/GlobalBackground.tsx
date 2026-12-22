// Fundo liso, com uma única luz ciano bem fraca no topo da tela
const GlobalBackground = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-background">
    <div
      className="absolute left-1/2 top-0 h-[620px] w-[1400px] max-w-[220vw] -translate-x-1/2 -translate-y-1/2"
      style={{ background: "radial-gradient(closest-side, hsl(var(--primary) / 0.13), transparent)" }}
    />
  </div>
);

export default GlobalBackground;
