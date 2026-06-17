"use client";

import { useState } from "react";
import { securityMeasures } from "@/lib/security-config";

export default function SecurityAudit() {
  const [isOpen, setIsOpen] = useState(false);
  const passCount = securityMeasures.filter((m) => m.status === "PASS").length;

  return (
    <section
      id="security"
      className="border-t border-white/5 px-6 py-20"
      aria-labelledby="security-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="security-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Security Posture
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Real security measures implemented on this portfolio — not decorative
          checkmarks.
        </p>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="mt-8 inline-flex items-center gap-2 rounded-lg border border-cyber-blue/30 bg-deep-slate px-5 py-3 font-mono text-sm text-cyber-blue transition-colors hover:bg-cyber-blue/10"
          aria-expanded={isOpen}
          aria-controls="security-audit-panel"
        >
          <span
            className={`inline-block transition-transform ${isOpen ? "rotate-90" : ""}`}
            aria-hidden="true"
          >
            ▶
          </span>
          Run Security Audit
        </button>

        {isOpen && (
          <aside
            id="security-audit-panel"
            className="mt-6 overflow-hidden rounded-xl border border-white/5 bg-slate-black"
            aria-label="Security audit report"
          >
            <div className="border-b border-white/5 bg-deep-slate px-4 py-3">
              <p className="font-mono text-xs text-muted">
                audit-report — {passCount}/{securityMeasures.length} checks passed
              </p>
            </div>
            <ul className="divide-y divide-white/5">
              {securityMeasures.map((measure) => (
                <li
                  key={measure.id}
                  className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {measure.name}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {measure.description}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 self-start rounded px-2 py-1 font-mono text-xs sm:self-center ${
                      measure.status === "PASS"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {measure.statusCode}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </section>
  );
}
