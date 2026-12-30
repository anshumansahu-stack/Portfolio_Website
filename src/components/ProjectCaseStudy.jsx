import { useState } from "react";
import SpotlightCard from "./SpotlightCard.jsx";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  ImageOff,
} from "lucide-react";

// lucide-react removed brand icons — inline GitHub mark instead.
function GitHubMark(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/**
 * ProjectCaseStudy — ROADMAP.md §2.2 / §2.3
 * Full-width dark glass case-study card rendered from a portfolioData.projects
 * entry: header + status badges + live CTAs, tabbed Visual Proof slot
 * (architecture diagram / screenshot carousel), 4-pillar engineering
 * breakdown, and a verification & stack footer.
 */

const TABS = [
  { id: "architecture", label: "System Architecture" },
  { id: "screenshots", label: "Product Screenshots" },
];

export default function ProjectCaseStudy({ project }) {
  const [activeTab, setActiveTab] = useState("architecture");
  const [slide, setSlide] = useState(0);

  const screenshots = project.screenshots ?? [];
  const hasScreenshots = screenshots.length > 0;
  const currentShot = hasScreenshots
    ? screenshots[slide % screenshots.length]
    : null;

  const prevSlide = () =>
    setSlide((s) => (s - 1 + screenshots.length) % screenshots.length);
  const nextSlide = () => setSlide((s) => (s + 1) % screenshots.length);

  return (
    <SpotlightCard
      as="article"
      className="rounded-2xl border border-slate-800 bg-[#111821]/90 p-6 lg:p-10"
    >
      {/* 1. Header & Live Links (§2.2.1 / §2.3.1) */}
      <header>
        <h3 className="font-display text-2xl font-bold text-slate-50 lg:text-3xl">
          {project.title}
          <span className="text-lg font-semibold text-slate-400 lg:text-xl">
            {" "}
            — {project.subtitle}
          </span>
        </h3>

        {/* Status badges (JetBrains Mono) */}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Status badges">
          {project.badges.map((badge) => (
            <li
              key={badge}
              className="rounded-full border border-slate-700 px-3 py-1 font-mono text-[10px] text-slate-300 sm:text-xs"
            >
              {badge}
            </li>
          ))}
        </ul>

        {/* Primary CTAs — URLs sourced strictly from portfolioData */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
          >
            Live App <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-emerald-400 hover:text-emerald-400"
          >
            <GitHubMark className="h-4 w-4" />
            {project.id === "vyapar-dock" ? "Frontend Repo" : "GitHub Repo"}
          </a>
          {project.docsUrl ? (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-emerald-400 hover:text-emerald-400"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Backend API Docs
            </a>
          ) : null}
        </div>
      </header>

      {/* 2. Visual Proof Slot — Interactive Tabs (§2.2.2 / §2.3.2) */}
      <div
        role="tablist"
        aria-label={`${project.title} visual proof`}
        className="mt-8 flex gap-6 border-b border-slate-800"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`-mb-px border-b-2 pb-3 font-mono text-xs transition-colors sm:text-sm ${
              activeTab === tab.id
                ? "border-accent-emerald text-accent-emerald"
                : "border-transparent text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "architecture" ? (
        /* Tab A — System Architecture Diagram (CSS flow) */
        <div
          role="tabpanel"
          className="mt-6 flex flex-col items-stretch gap-3 md:flex-row md:items-center"
        >
          {project.architecture.map((node, i) => (
            <div key={node.label} className="flex items-center gap-3 md:flex-1">
              <div className="flex-1 rounded-xl border border-slate-700/80 bg-obsidian/60 p-4 text-center">
                <p className="text-sm font-medium text-slate-100">
                  {node.label}
                </p>
                {node.sub ? (
                  <p className="mt-1 font-mono text-[10px] text-slate-500">
                    {node.sub}
                  </p>
                ) : null}
              </div>
              {node.connector && i < project.architecture.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="font-mono text-lg text-emerald-500/70"
                >
                  {node.connector}
                </span>
              ) : null}
            </div>
          ))}
        </div>
      ) : (
        /* Tab B — Product Screenshots carousel (slots pending §5.2 assets) */
        <div role="tabpanel" className="mt-6">
          {hasScreenshots ? (
            <figure className="relative">
              <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-700 bg-obsidian/60">
                {currentShot.src ? (
                  <img
                    src={currentShot.src}
                    alt={currentShot.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 px-6 text-center">
                    <ImageOff
                      className="h-6 w-6 text-slate-600"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs text-slate-500">
                      {currentShot.title}
                    </p>
                    <p className="font-mono text-[10px] text-slate-600">
                      // screenshot pending — public/projects/ (ROADMAP §5.2)
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous screenshot"
                  className="rounded-full border border-slate-700 p-1.5 text-slate-400 transition-colors hover:border-emerald-400 hover:text-emerald-400"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-[10px] text-slate-500">
                  {(slide % screenshots.length) + 1} / {screenshots.length}
                </span>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next screenshot"
                  className="rounded-full border border-slate-700 p-1.5 text-slate-400 transition-colors hover:border-emerald-400 hover:text-emerald-400"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </figcaption>
            </figure>
          ) : (
            <p className="font-mono text-xs text-slate-500">
              // No screenshots configured for this project.
            </p>
          )}
        </div>
      )}

      {/* 3. 4-Pillar Engineering Breakdown (§2.2.3 / §2.3.3) */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {project.pillars.map((pillar) => (
          <SpotlightCard
            key={pillar.num}
            lift
            className="rounded-xl border border-slate-800 bg-obsidian/40 p-5"
          >
            <p className="font-mono text-sm font-medium text-accent-emerald/80">
              {pillar.num} ·
            </p>
            <h4 className="mt-2 font-display text-base font-semibold text-slate-100">
              {pillar.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {pillar.text}
            </p>
          </SpotlightCard>
        ))}
      </div>

      {/* 4. Verification & Stack Footer (§2.2.4 / §2.3.4) */}
      <footer className="mt-8 border-t border-slate-800 pt-6">
        {project.testGates ? (
          <p className="font-mono text-xs text-slate-500">{project.testGates}</p>
        ) : null}
        <ul
          className="mt-4 flex flex-wrap gap-2"
          aria-label={`${project.title} stack`}
        >
          {project.stackPills.map((pill) => (
            <li
              key={pill}
              className="rounded bg-slate-800/60 px-2.5 py-1 font-mono text-[10px] text-slate-300"
            >
              {pill}
            </li>
          ))}
        </ul>
      </footer>
    </SpotlightCard>
  );
}