import { ChevronDown, FileDown, Mail, Store } from "lucide-react";
import portfolioData from "../data/portfolioData.js";

/**
 * Hero — ROADMAP.md §1.3 (Centered Hero Viewport, 100vh)
 *  1. Name lockup (Space Grotesk Bold, uppercase, tracking-[0.22em])
 *  2. Role strip (JetBrains Mono)
 *  3. Five 44px circular action buttons
 *  4. 4-tab smooth-scroll navigation bar
 *  5. Animated scroll cue → #projects
 *
 * NOTE: lucide-react removed brand icons, so GitHub/LinkedIn use inline
 * brand SVGs; all generic icons come from Lucide per the target stack.
 */

const { personal } = portfolioData;

const NAV_TABS = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Experience & Stack", href: "#experience" },
  { label: "Hire on Fiverr", href: "#hire", accent: true },
];

// Shared classes for the five circular action buttons (§1.3.3: 44px, ring style)
const ACTION_BTN =
  "flex h-11 w-11 items-center justify-center rounded-full border border-slate-600/80 text-slate-300 transition-colors duration-200 hover:border-emerald-400 hover:text-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400";

function GitHubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export default function Hero() {
  const { socials, resumePdfPath } = personal;

  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="relative flex h-screen flex-col">
      {/* 4-Tab Smooth-Scroll Navigation Bar (§1.3.4) */}
      <nav
        aria-label="Primary"
        className="flex items-center justify-center gap-4 px-4 pt-6 sm:gap-8"
      >
        {NAV_TABS.map((tab) => (
          <a
            key={tab.href}
            href={tab.href}
            className={`font-mono text-[11px] transition-colors duration-200 sm:text-xs ${
              tab.accent
                ? "text-accent-emerald hover:text-emerald-300"
                : "text-slate-400 hover:text-slate-100"
            }`}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      {/* Centered viewport content */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        {/* 1. Name Lockup (§1.3.1) */}
        <h1 className="font-display text-4xl font-bold tracking-[0.22em] text-[#F8FAFC] uppercase sm:text-6xl md:text-7xl">
          <span className="block">Anshuman</span>
          <span className="mt-2 block">Sahu</span>
        </h1>

        {/* 2. Role Strip (§1.3.2) */}
        <p className="mt-6 font-mono text-xs text-[#94A3B8] sm:text-sm">
          Full-Stack Engineer • AI Builder • Open Source Contributor
        </p>

        {/* 3. Five Circular Action Buttons (§1.3.3) */}
        <div className="mt-10 flex items-center gap-4">
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className={ACTION_BTN}
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>

          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className={ACTION_BTN}
          >
            <GitHubIcon className="h-5 w-5" />
          </a>

          {/* TODO (ROADMAP §5.2): export LaTeX resume to public/resume.pdf */}
          <a
            href={resumePdfPath}
            download
            aria-label="Download resume PDF"
            title="Download Resume (PDF)"
            className={ACTION_BTN}
          >
            <FileDown className="h-5 w-5" />
          </a>

          <a
            href={`mailto:${socials.email}`}
            aria-label="Send direct email"
            title="Email"
            className={ACTION_BTN}
          >
            <Mail className="h-5 w-5" />
          </a>

          {/* TODO: socials.fiverr is empty in portfolioData — button disabled
              until the Fiverr profile URL is added (ROADMAP §5.2 checklist). */}
          {socials.fiverr ? (
            <a
              href={socials.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fiverr profile"
              title="Fiverr"
              className={ACTION_BTN}
            >
              <Store className="h-5 w-5" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-label="Fiverr profile — link not set yet"
              title="Fiverr (link pending — see ROADMAP §5.2)"
              className={`${ACTION_BTN} cursor-not-allowed opacity-40 hover:border-slate-600/80 hover:text-slate-300`}
            >
              <Store className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* 5. Scroll Cue (§1.3.5) */}
      <button
        type="button"
        onClick={scrollToProjects}
        aria-label="Scroll to projects"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400 transition-colors hover:text-emerald-400"
      >
        <ChevronDown className="h-6 w-6" />
      </button>
    </header>
  );
}