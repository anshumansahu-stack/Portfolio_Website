import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, FileDown, Mail } from "lucide-react";
import portfolioData from "../data/portfolioData.js";

/**
 * HireSection — ROADMAP.md §5.1 (#hire)
 * Centered obsidian conversion card with emerald border glow, pulsing
 * availability pill, headline, and a three-action row:
 *  1. Primary   — Hire Me on Fiverr ↗ (falls back to a clean "Email me"
 *                 mailto action while socials.fiverr is empty)
 *  2. Secondary — Copy Email with instant "Copied!" toast feedback
 *  3. Tertiary  — Download Resume (PDF)
 */
export default function HireSection() {
  const { socials, resumePdfPath, availability } = portfolioData.personal;
  const [copied, setCopied] = useState(false);
  const toastTimer = useRef(null);

  // Clear the pending toast timeout on unmount.
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
    } catch {
      // Clipboard API unavailable (e.g., non-secure context) — execCommand fallback.
      const ta = document.createElement("textarea");
      ta.value = socials.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hire"
      aria-label="Hire on Fiverr"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="relative mx-auto max-w-3xl rounded-2xl border border-emerald-500/40 bg-obsidian/90 p-8 text-center shadow-[0_0_50px_rgba(16,185,129,0.12)] sm:p-12">
        {/* Status pill — pulsing green dot (§5.1.2) */}
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs text-emerald-300">
            {availability}
          </span>
        </p>

        {/* Headline (§5.1.3) */}
        <h2 className="mt-6 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
          Need a production full-stack app, grounded AI integration, or custom
          analytics pipeline?
        </h2>

        {/* Action row (§5.1.4) */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {socials.fiverr ? (
            <a
              href={socials.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-bold tracking-wide text-white transition-colors hover:bg-emerald-500"
            >
              Hire Me on Fiverr
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            /* Fiverr gig not live yet — a clean, confident "Email me" mailto
               action with the same high-contrast CTA styling. Upgrades
               automatically to the Fiverr button once socials.fiverr is set. */
            <a
              href={`mailto:${socials.email}?subject=Full-stack%20project%20inquiry`}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-bold tracking-wide text-white transition-colors hover:bg-emerald-500"
            >
              Email me
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={copyEmail}
            className="relative inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-400"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? "Copied!" : `Copy Email (${socials.email})`}

            {/* Instant "Copied!" toast feedback */}
            <span
              role="status"
              aria-live="polite"
              className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded bg-emerald-500 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-950 transition-opacity duration-200 ${
                copied ? "opacity-100" : "opacity-0"
              }`}
            >
              Copied!
            </span>
          </button>

          {/* TODO (ROADMAP §5.2): export LaTeX resume to public/resume.pdf */}
          <a
            href={resumePdfPath}
            download
            className="inline-flex items-center gap-2 text-sm text-slate-300 underline-offset-4 transition-colors hover:text-emerald-400 hover:underline"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}