import { aboutCopy, heroCopy } from "@/lib/copy";

export default function HeroAbout() {
  return (
    <section
      id="hero"
      className="px-6 py-20 lg:py-28"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-3" id="about">
          <p className="font-mono text-xs uppercase tracking-widest text-cyber-blue">
            Portfolio
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {heroCopy.headlineLine1}
            <br />
            <span className="text-cyber-blue">{heroCopy.headlineLine2}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {heroCopy.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={heroCopy.ctaPrimary.href}
              className="inline-flex items-center justify-center rounded-lg bg-cyber-blue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cyber-blue/90"
            >
              {heroCopy.ctaPrimary.label}
            </a>
            <a
              href={heroCopy.ctaSecondary.href}
              download
              className="inline-flex items-center justify-center rounded-lg border border-trade-brass px-6 py-3 text-sm font-medium text-trade-brass transition-colors hover:bg-trade-brass/10"
            >
              {heroCopy.ctaSecondary.label}
            </a>
          </div>
        </div>

        <aside
          className="lg:col-span-2"
          aria-labelledby="about-heading"
        >
          <div className="rounded-xl border border-white/5 bg-deep-slate p-6 lg:border-l-4 lg:border-l-cyber-blue lg:p-8">
            <h2
              id="about-heading"
              className="text-sm font-semibold uppercase tracking-wider text-muted"
            >
              {aboutCopy.title}
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/90">
              {aboutCopy.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
