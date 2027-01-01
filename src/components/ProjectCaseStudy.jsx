import { useState } from "react";
import SpotlightCard from "./SpotlightCard.jsx";
import { ExternalLink, FileText, ImageOff } from "lucide-react";

// lucide-react removed brand icons — inline GitHub mark instead.
function GitHubMark(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.95.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/**
 * ProjectCaseStudy — client-first project card (ROADMAP.md §2.2 / §2.3).
 *
 *  1. Top    — title + subtitle, "Problem Solved" callout, Live App /
 *              Backend API Docs / GitHub CTAs (URLs strictly from portfolioData).
 *  2. Visual — ONE screenshot preview (project.screenshotPath) with a graceful
 *              styled fallback frame until the asset is added (onError),
 *              alongside key tech-stack pills.
 *  3. Toggle — "Technical details ▾" (closed by default) revealing the system
 *              architecture flow, 4-pillar engineering breakdown, and
 *              engineering highlights & diagnostics.
 */

export default function ProjectCaseStudy({ project }) {
  const [imgError, setImgError] = useState(false);
  const [techOpen, setTechOpen] = useState(false);

  return (
    <SpotlightCard
      as="article"
      className="rounded-2xl border border-slate-800 bg-[#111821]/90 p-6 lg:p-10"
    >
      {/* 1. Header — title, Problem Solved callout, live CTAs */}
      <header>
        <h3 className="font-display text-2xl font-bold text-slate-50 lg:text-3xl">
          {project.title}
          <span className="text-lg font-semibold text-slate-300 lg:text-xl">
            {" "}
            — {project.subtitle}
          </span>
        </h3>

        {/* Problem Solved callout — client-first lead */}
        {project.problemSolved ? (
          <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 sm:p-5">
            <p className="font-mono text-[11px] font-semibold tracking-widest text-emerald-300 uppercase">
              Problem Solved
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              {project.problemSolved}
            </p>
          </div>
        ) : null}

        {/* Primary CTAs — URLs sourced strictly from portfolioData */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-200"
          >
            Live App <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-300"
          >
            <GitHubMark className="h-4 w-4" />
            {project.id === "vyapar-dock" ? "Frontend Repo" : "GitHub Repo"}
          </a>
          {project.backendDocsUrl ? (
            <a
              href={project.backendDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-300"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Backend API Docs
            </a>
          ) : null}
        </div>
      </header>
      {/* 2. Primary visual — single screenshot preview + key tech stack */}
      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <figure className="lg:col-span-3">
          <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-700 bg-obsidian/60">
            {project.screenshotPath && !imgError ? (
              <img
                src={project.screenshotPath}
                alt={project.screenshotAlt ?? `${project.title} preview`}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 px-6 text-center">
                <ImageOff
                  className="h-6 w-6 text-slate-500"
                  aria-hidden="true"
                />
                <p className="font-mono text-xs text-slate-300">
                  {project.screenshotAlt}
                </p>
                <p className="font-mono text-[10px] text-slate-300">
                  // preview pending — public/projects/
                </p>
              </div>
            )}
          </div>
        </figure>

        <div className="lg:col-span-2">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-emerald-300 uppercase">
            Key Tech Stack
          </p>
          <ul
            className="mt-3 flex flex-wrap gap-2"
            aria-label={`${project.title} tech stack`}
          >
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded bg-slate-800 px-2.5 py-1 font-mono text-[10px] text-slate-200"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* 3. Collapsible technical details — closed by default */}
      <div className="mt-8 border-t border-slate-800 pt-6">
        <button
          type="button"
          aria-expanded={techOpen}
          onClick={() => setTechOpen((open) => !open)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-300"
        >
          {techOpen ? "Hide technical details ▴" : "Technical details ▾"}
        </button>

        {techOpen ? (
          <div className="mt-6 flex flex-col gap-8">
            {/* 3a. System architecture flow */}
            {project.architecture?.length ? (
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-widest text-emerald-300 uppercase">
                  System Architecture
                </p>
                <div className="mt-4 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
                  {project.architecture.map((node, i) => (
                    <div
                      key={node.label}
                      className="flex items-center gap-3 md:flex-1"
                    >
                      <div className="flex-1 rounded-xl border border-slate-700/80 bg-obsidian/60 p-4 text-center">
                        <p className="text-sm font-medium text-slate-100">
                          {node.label}
                        </p>
                        {node.sub ? (
                          <p className="mt-1 font-mono text-[10px] text-slate-300">
                            {node.sub}
                          </p>
                        ) : null}
                      </div>
                      {node.connector &&
                      i < project.architecture.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="font-mono text-lg text-emerald-400"
                        >
                          {node.connector}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* 3b. 4-pillar engineering breakdown */}
            {project.pillars?.length ? (
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-widest text-emerald-300 uppercase">
                  Engineering Breakdown
                </p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {project.pillars.map((pillar) => (
                    <div
                      key={pillar.num}
                      className="rounded-xl border border-slate-800 bg-obsidian/40 p-5"
                    >
                      <p className="font-mono text-sm font-medium text-accent-emerald/80">
                        {pillar.num} ·
                      </p>
                      <h4 className="mt-2 font-display text-base font-semibold text-slate-100">
                        {pillar.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {pillar.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* 3c. Engineering highlights & diagnostics */}
            {project.highlights?.length ? (
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-widest text-emerald-300 uppercase">
                  Highlights & Diagnostics
                </p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-200"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </SpotlightCard>
  );
}