import { ArrowRight, BadgeCheck } from "lucide-react";
import portfolioData from "../data/portfolioData.js";
import SpotlightCard from "./SpotlightCard.jsx";

/**
 * ServicesSection — ROADMAP.md Phase 3 (#services)
 * 3-column Bento grid rendered directly from portfolioData.freelanceServices,
 * each card carrying a concrete proof point from the flagship READMEs.
 *
 * CTA: "Order on Fiverr →" links to portfolioData.personal.socials.fiverr.
 * While that URL is unset (ROADMAP §5.2 checklist), the CTA renders as a
 * disabled control pointing buyers to the email fallback instead — no URL
 * is ever invented.
 */
export default function ServicesSection() {
  const fiverrUrl = portfolioData.personal.socials.fiverr;
  const email = portfolioData.personal.socials.email;

  return (
    <section
      id="services"
      aria-label="Freelance services"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <p className="text-center font-mono text-xs tracking-widest text-accent-emerald uppercase">
        Freelance Services
      </p>
      <h2 className="mt-3 text-center font-display text-3xl font-bold text-slate-50 sm:text-4xl">
        Production Engineering, Packaged for Fiverr
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {portfolioData.freelanceServices.map((service, index) => (
          <SpotlightCard
            as="article"
            key={service.id}
            lift
            className="flex flex-col rounded-2xl border border-slate-800 bg-[#111821]/90 p-6"
          >
            {/* Card number + anchor proof point */}
            <p className="font-mono text-sm font-medium text-accent-emerald/80">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold text-slate-50">
              {service.title}
            </h3>
            {service.proof ? (
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-accent-emerald">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {service.proof}
              </p>
            ) : null}

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {service.description}
            </p>

            {/* Deliverables checklist */}
            <ul className="mt-5 flex flex-1 flex-col gap-2.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-300"
                >
                  <BadgeCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald/70"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            {/* Tech tags */}
            <ul
              className="mt-5 flex flex-wrap gap-1.5"
              aria-label={`${service.title} tech tags`}
            >
              {service.techTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded bg-slate-800/60 px-2 py-0.5 font-mono text-[10px] text-slate-400"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-6 border-t border-slate-800 pt-4">
              {fiverrUrl ? (
                <a
                  href={fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-emerald transition-colors hover:text-emerald-300"
                >
                  Order on Fiverr <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                /* TODO (ROADMAP §5.2): set socials.fiverr, then this becomes
                   a live "Order on Fiverr →" link. */
                <a
                  href={`mailto:${email}?subject=Fiverr%20project%20inquiry`}
                  className="inline-flex cursor-default items-center gap-1.5 text-sm font-medium text-slate-500"
                  title="Fiverr link pending — email instead (ROADMAP §5.2)"
                >
                  Order on Fiverr{" "}
                  <span className="font-mono text-[10px]">(email me)</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}