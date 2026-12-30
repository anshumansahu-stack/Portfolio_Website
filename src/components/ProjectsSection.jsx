import portfolioData from "../data/portfolioData.js";
import ProjectCaseStudy from "./ProjectCaseStudy.jsx";

/**
 * ProjectsSection — ROADMAP.md Phase 2 (#projects)
 * Flagship-first ordering: featured builds render before the rest,
 * straight from portfolioData.projects.
 */
export default function ProjectsSection() {
  const projects = [...portfolioData.projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured),
  );

  return (
    <section
      id="projects"
      aria-label="Flagship projects"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <p className="text-center font-mono text-xs tracking-widest text-accent-emerald uppercase">
        Flagship Engineering
      </p>
      <h2 className="mt-3 text-center font-display text-3xl font-bold text-slate-50 sm:text-4xl">
        Live, Verifiable Engineering Depth
      </h2>

      <div className="mt-12 flex flex-col gap-10">
        {projects.map((project) => (
          <ProjectCaseStudy key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}