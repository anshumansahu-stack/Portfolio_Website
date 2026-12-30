import portfolioData from "../data/portfolioData.js";
import SpotlightCard from "./SpotlightCard.jsx";

/**
 * EducationSection — Education & Academic Milestones (#education)
 * Dedicated 2×2 showcase rendered from portfolioData.education, grounded in
 * official scorecards (NITW CGPA, JEE Main 2022 percentile report, CHSE Class
 * XII, CBSE Class X). Each SpotlightCard carries:
 *  - Institution (Space Grotesk bold) + right-aligned emerald JetBrains Mono
 *    score/rank badge (CGPA: 7.59 · 97.02%ile · 94.0% · 96.67%)
 *  - Degree/exam line + period
 *  - highlights & coursework as crisp emerald/slate pills so District Topper
 *    honors, 100/100 Mathematics scores, and NITW leadership roles stand out.
 */
export default function EducationSection() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      aria-label="Education and academic milestones"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <p className="text-center font-mono text-xs tracking-widest text-accent-emerald uppercase">
        NIT Warangal · JEE Main · Class XII &amp; X
      </p>
      <h2 className="mt-3 text-center font-display text-3xl font-bold text-slate-50 sm:text-4xl">
        Education &amp; Academic Milestones
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {education.map((entry) => (
          <SpotlightCard
            as="article"
            key={entry.id}
            lift
            className="flex flex-col rounded-2xl border border-slate-800 bg-[#111821]/90 p-6"
          >
            {/* Top row — institution + right-aligned emerald score badge */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-50">
                {entry.institution}
              </h3>
              <span className="shrink-0 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-accent-emerald">
                {entry.score}
              </span>
            </div>

            {/* Second row — degree / exam + period */}
            <p className="mt-2 text-sm text-slate-400">{entry.degree}</p>
            <p className="mt-1 font-mono text-xs text-slate-500">
              {entry.period}
            </p>

            {/* Bottom — highlights (emerald) & coursework (slate) pills */}
            {entry.highlights?.length || entry.coursework?.length ? (
              <ul
                className="mt-4 flex flex-wrap gap-2"
                aria-label={`${entry.institution} honors & coursework`}
              >
                {(entry.highlights ?? []).map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1 font-mono text-[10px] text-emerald-300/90"
                  >
                    {item}
                  </li>
                ))}
                {(entry.coursework ?? []).map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-slate-700 bg-slate-800/40 px-3 py-1 font-mono text-[10px] text-slate-300"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            ) : null}
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}