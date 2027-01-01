import portfolioData from "../data/portfolioData.js";
import SpotlightCard from "./SpotlightCard.jsx";

/**
 * EducationSection — compact single-strip education showcase (#education).
 * Renders the trimmed portfolioData.education (NIT Warangal only) as one
 * clean card: institution, degree, period, score badge, and the single
 * summaryLine highlight — no 4-card grid, no Class X/XII or JEE entries.
 */
export default function EducationSection() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-label="Education"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <p className="text-center font-mono text-xs tracking-widest text-accent-emerald uppercase">
        NIT Warangal
      </p>
      <h2 className="mt-3 text-center font-display text-3xl font-bold text-slate-50 sm:text-4xl">
        Education
      </h2>

      {/* Single compact strip — one card, not a grid */}
      <div className="mx-auto mt-10 max-w-3xl">
        {education.map((entry) => (
          <SpotlightCard
            key={entry.id}
            as="article"
            className="rounded-2xl border border-slate-800 bg-[#111821]/90 p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-50">
                {entry.institution}
              </h3>
              <span className="shrink-0 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-accent-emerald">
                {entry.score}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-200">{entry.degree}</p>
            <p className="mt-1 font-mono text-xs text-slate-300">
              {entry.period}
            </p>
            {entry.summaryLine ? (
              <p className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/5 px-3 py-2 font-mono text-[11px] leading-relaxed text-emerald-300">
                {entry.summaryLine}
              </p>
            ) : null}
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}