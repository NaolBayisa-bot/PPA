"use client";

import { FormEvent, useState } from "react";
import { footerCopy } from "@/lib/copy";

const projectTypes = [
  "Portfolio / Website",
  "Mobile App",
  "Security Review",
  "Operations Dashboard",
  "Other",
];

const budgetRanges = [
  "Exploring",
  "Under $500",
  "$500 - $1,500",
  "$1,500 - $5,000",
  "$5,000+",
];

export default function ContactQuestionnaire() {
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setStatus("Sending your message...");

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      projectType: String(formData.get("projectType") ?? "").trim(),
      budget: String(formData.get("budget") ?? "").trim(),
      timeline: String(formData.get("timeline") ?? "").trim(),
      question: String(formData.get("question") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(data.message ?? "Unable to send your message right now.");
      }

      form.reset();
      setStatus(data.message ?? "Your message was sent.");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Unable to send your message.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-white/5 bg-deep-slate/30 px-6 py-20"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="lg:col-span-2">
          <p className="font-mono text-xs uppercase tracking-widest text-trade-brass">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Start a project conversation
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Share the contact details, project context, timeline, and the main
            question you want answered. The form sends the details directly to
            my inbox so the conversation starts with the right information.
          </p>
          <div className="mt-8 rounded-xl border border-white/5 bg-slate-black/50 p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Direct email
            </p>
            <a
              href={`mailto:${footerCopy.email}`}
              className="mt-2 inline-block text-sm font-medium text-cyber-blue transition-colors hover:text-cyber-blue/80"
            >
              {footerCopy.email}
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3"
          aria-describedby="contact-status"
        >
          <div className="rounded-xl border border-white/5 bg-deep-slate p-6 shadow-2xl shadow-black/20 lg:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-foreground">
                Name
                <input
                  required
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="mt-2 w-full rounded-lg border border-white/10 bg-slate-black px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-cyber-blue"
                  placeholder="Your name"
                />
              </label>

              <label className="block text-sm font-medium text-foreground">
                Email
                <input
                  required
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="mt-2 w-full rounded-lg border border-white/10 bg-slate-black px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-cyber-blue"
                  placeholder="you@example.com"
                />
              </label>

              <label className="block text-sm font-medium text-foreground">
                Project type
                <select
                  required
                  name="projectType"
                  defaultValue=""
                  className="mt-2 w-full rounded-lg border border-white/10 bg-slate-black px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-cyber-blue"
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-medium text-foreground">
                Budget range
                <select
                  required
                  name="budget"
                  defaultValue=""
                  className="mt-2 w-full rounded-lg border border-white/10 bg-slate-black px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-cyber-blue"
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-5 block text-sm font-medium text-foreground">
              Timeline
              <input
                required
                name="timeline"
                type="text"
                className="mt-2 w-full rounded-lg border border-white/10 bg-slate-black px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-cyber-blue"
                placeholder="Example: this month, 6 weeks, flexible"
              />
            </label>

            <label className="mt-5 block text-sm font-medium text-foreground">
              Question or project details
              <textarea
                required
                name="question"
                rows={6}
                className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-slate-black px-4 py-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-cyber-blue"
                placeholder="Tell me what you need built, improved, reviewed, or planned."
              />
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p
                id="contact-status"
                className="text-xs text-muted"
                aria-live="polite"
              >
                {status || "Required fields help me respond with useful next steps."}
              </p>
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center justify-center rounded-lg bg-cyber-blue px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cyber-blue/90 focus:outline-none focus:ring-2 focus:ring-cyber-blue focus:ring-offset-2 focus:ring-offset-deep-slate disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSending ? "Sending..." : "Send Inquiry"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
