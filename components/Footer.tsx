import { footerCopy } from "@/lib/copy";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/5 bg-deep-slate px-6 py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="font-mono text-sm font-bold text-foreground">
            {footerCopy.name}
          </p>
          <p className="mt-1 text-sm text-muted">{footerCopy.tagline}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <a
            href={`mailto:${footerCopy.email}`}
            className="text-sm text-cyber-blue transition-colors hover:text-cyber-blue/80"
          >
            {footerCopy.email}
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl items-center justify-between border-t border-white/5 pt-8">
        <p className="text-xs text-muted">
          &copy; {footerCopy.year} {footerCopy.name}. All rights reserved.
        </p>
        <a
          href="#hero"
          className="text-xs text-muted transition-colors hover:text-foreground"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
