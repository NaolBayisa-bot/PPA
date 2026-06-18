const nodes = [
  { label: "Build", className: "left-[9%] top-[62%]", tone: "bg-cyber-blue" },
  { label: "Scan", className: "left-[27%] top-[27%]", tone: "bg-emerald-500" },
  { label: "Route", className: "left-[52%] top-[55%]", tone: "bg-trade-brass" },
  { label: "Ship", className: "left-[78%] top-[31%]", tone: "bg-cyber-blue" },
  { label: "Trust", className: "left-[88%] top-[70%]", tone: "bg-emerald-500" },
];

const packets = [
  { className: "signal-packet-a", label: "Encrypted packet moving east" },
  { className: "signal-packet-b", label: "Audit packet moving west" },
  { className: "signal-packet-c", label: "Trade signal moving across route" },
];

export default function SignalMapAnimation() {
  return (
    <section
      className="border-y border-white/5 bg-slate-black px-6 py-16"
      aria-labelledby="signal-map-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-trade-brass">
            Motion Study
          </p>
          <h2
            id="signal-map-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Secure signals moving through a global workflow.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
            A simple animated system map for the portfolio: code gets built,
            scanned, routed, shipped, and trusted.
          </p>
        </div>

        <div
          className="signal-map relative h-[22rem] overflow-hidden rounded-lg border border-white/10 bg-deep-slate/80"
          aria-label="Animated map of secure operations signals"
        >
          <div className="signal-grid absolute inset-0" aria-hidden="true" />
          <div className="signal-sweep absolute inset-y-0 w-1/3" aria-hidden="true" />

          <div className="absolute left-[10%] right-[8%] top-1/2 h-px -translate-y-1/2 bg-white/10" />
          <div className="signal-route signal-route-one" aria-hidden="true" />
          <div className="signal-route signal-route-two" aria-hidden="true" />
          <div className="signal-route signal-route-three" aria-hidden="true" />

          {packets.map((packet) => (
            <span
              key={packet.className}
              className={`signal-packet ${packet.className}`}
              aria-label={packet.label}
            />
          ))}

          {nodes.map((node) => (
            <div
              key={node.label}
              className={`absolute ${node.className} -translate-x-1/2 -translate-y-1/2`}
            >
              <span
                className={`signal-node relative flex h-12 w-12 items-center justify-center rounded-full ${node.tone} shadow-lg`}
              >
                <span className="h-3 w-3 rounded-full bg-white" />
              </span>
              <span className="mt-3 block text-center font-mono text-[11px] uppercase tracking-wider text-foreground/80">
                {node.label}
              </span>
            </div>
          ))}

          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-wider text-muted">
            <span>Checksum: valid</span>
            <span>Latency: 24ms</span>
            <span>Route: live</span>
          </div>
        </div>
      </div>
    </section>
  );
}
