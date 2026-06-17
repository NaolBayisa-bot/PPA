import { competenciesCopy } from "@/lib/copy";

const accentMap: Record<string, string> = {
  engineering: "border-cyber-blue",
  security: "border-trade-brass",
  trade: "border-emerald-500",
};

export default function Competencies() {
  return (
    <section
      id="skills"
      className="border-t border-white/5 bg-deep-slate/30 px-6 py-20"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="skills-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {competenciesCopy.title}
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          {competenciesCopy.subtitle}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {competenciesCopy.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className={`rounded-xl border border-white/5 border-t-2 bg-deep-slate p-6 ${accentMap[pillar.id] ?? "border-cyber-blue"}`}
            >
              <h3 className="text-lg font-semibold text-foreground">
                {pillar.label}
              </h3>
              <ul className="mt-4 space-y-2">
                {pillar.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono text-xs text-muted"
                  >
                    <span className="mr-2 text-cyber-blue">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
