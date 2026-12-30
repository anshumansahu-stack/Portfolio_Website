import ConstellationCanvas from "./components/ConstellationCanvas.jsx";
import Hero from "./components/Hero.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import EducationSection from "./components/EducationSection.jsx";
import HireSection from "./components/HireSection.jsx";

/**
 * App shell — roadmap phases complete:
 * Hero → Projects → Services → Experience & Stack → Education → Hire.
 */
export default function App() {
  // No opaque background on the outer wrapper — it would cover the fixed
  // z-0 ConstellationCanvas layer. Stacking: canvas z-0 → content z-10.
  return (
    <div className="relative min-h-screen overflow-x-hidden text-slate-100">
      {/* Fixed particle-mesh background + ambient corner glow (§1.2) */}
      <ConstellationCanvas />

      <main className="relative z-10">
        <Hero />

        {/* Phase 2 (§2.2–2.3) — Flagship Project Showcases */}
        <ProjectsSection />

        {/* Phase 3 — Fiverr Freelance Services Grid */}
        <ServicesSection />

        {/* Phase 4 — Experience, Open Source & Technical Stack */}
        <ExperienceSection />

        {/* Education & Academic Milestones — dedicated showcase (#education) */}
        <EducationSection />

        {/* Phase 5 (§5.1) — Hire on Fiverr Conversion Footer */}
        <HireSection />
      </main>
    </div>
  );
}