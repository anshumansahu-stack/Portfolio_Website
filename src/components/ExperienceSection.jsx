import { Terminal } from "lucide-react";
import portfolioData from "../data/portfolioData.js";
import SpotlightCard from "./SpotlightCard.jsx";

/**
 * ExperienceSection — ROADMAP.md Phase 4 (#experience)
 * Asymmetric 2-column layout (lg:grid-cols-12 gap-8):
 *  §4.1 Left (lg:col-span-7)  — Open Source & Research
 *  §4.2 Right (lg:col-span-5) — Categorized Engineering Stack (5 cards)
 * Education lives in its own dedicated section (EducationSection.jsx, #education).
 */

// Right-column stack cards mapped from portfolioData.skills (§4.2 titles)
const SKILL_GROUPS = [
  { key: "languages", title: "Languages" },
  { key: "frontend", title: "Frontend" },
  { key: "backendAndDatabases", title: "Backend & Databases" },
  { key: "aiAndDataScience", title: "AI, NLP & Quantum" },
  { key: "toolsAndPlatforms", title: "Testing, DevOps & Cloud" },
];

export default function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      aria-label="Experience and technical stack"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <p className="text-center font-mono text-xs tracking-widest text-accent-emerald uppercase">
        Experience & Stack
      </p>
      <h2 className="mt-3 text-center font-display text-3xl font-bold text-slate-50 sm:text-4xl">
        Open Source, Research & Engineering Depth
      </h2>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* ── §4.1 Left Column — Open Source, Research & Education ── */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {experience.map((role) => (
            <SpotlightCard
              as="article"
              key={`${role.organization}-${role.period}`}
              className="rounded-2xl border border-slate-800 bg-[#111821]/90 p-6"
            >
              <header className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-50">
                    {role.role}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {role.organization}
                    {role.location ? (
                      <span className="text-slate-500"> · {role.location}</span>
                    ) : null}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-slate-500">
                    {role.period}
                  </p>
                  <p className="mt-1 inline-block rounded-full border border-emerald-500/40 px-2.5 py-0.5 font-mono text-[10px] text-accent-emerald">
                    {role.type}
                  </p>
                </div>
              </header>

              <ul className="mt-4 flex flex-col gap-2.5">
                {role.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm leading-relaxed text-slate-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-emerald/70"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>

        {/* ── §4.2 Right Column — Categorized Engineering Stack ── */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-slate-500">
            <Terminal className="h-4 w-4 text-accent-emerald" aria-hidden="true" />
            // categorized engineering stack
          </p>
          {SKILL_GROUPS.map(({ key, title }) => (
            <SpotlightCard
              key={key}
              className="rounded-xl border border-slate-800 bg-[#111821]/80 p-4"
            >
              <h3 className="font-mono text-xs font-medium tracking-wider text-accent-emerald uppercase">
                {title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {portfolioData.skills[key].map((skill) => (
                  <li
                    key={skill}
                    className="rounded bg-slate-800/60 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}