import { Metadata } from "next";
import Container, { Section } from "@/components/Container";
import RevealTitle from "@/components/RevealTitle";
import ProjectsClient from "@/app/projects/ProjectsClient";
import CTABand from "@/components/CTABand";
import {
  projectsData,
  keyProjectsHighlight,
  satisfiedClients,
  deploymentCities,
} from "@/content/projects";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Commercial Projects & Case Studies (20,000+ Workstations Delivered)",
  description:
    "Explore Dreamz Interiors case studies: 20,000+ workstations delivered and 10 Lakh+ sq. ft. completed across Mumbai, Pune, Noida, Kolkata, Hyderabad, Bengaluru, and New Delhi.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="pt-24 md:pt-32">
      <Section surface="paper" className="pt-8 md:pt-16 pb-12">
        <Container>
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs uppercase tracking-widest font-semibold text-orange bg-orange/10 px-2.5 py-1 rounded-[2px] border border-orange/20">
                Track Record
              </span>
              <span className="text-xs font-mono text-charcoal/60">
                20,000+ Workstations Delivered • 10 Lakh+ Sq. Ft. Completed
              </span>
            </div>

            <RevealTitle as="h1" className="text-display font-extrabold text-charcoal">
              Delivered without excuses.
            </RevealTitle>

            <p className="text-body-lg text-charcoal/80 max-w-2xl leading-relaxed">
              Every case study below reflects real commercial deployments across India—detailing the brief, site constraints, what Dreamz specified and assembled, and verified handover outcomes.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="stone">
        <Container>
          <ProjectsClient initialProjects={projectsData} />
        </Container>
      </Section>

      {/* Key Deployments & Satisfied Clients Portfolio Ledger */}
      <Section surface="paper">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest font-semibold text-orange">
                  Selected Key Projects
                </span>
                <RevealTitle as="h2" className="text-title-2 font-bold text-charcoal">
                  Notable multi-floor &amp; IT rollouts.
                </RevealTitle>
              </div>

              <div className="divide-y divide-charcoal/10 border-y border-charcoal/15">
                {keyProjectsHighlight.map((item) => (
                  <div
                    key={item.name}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <h3 className="font-heading text-base font-bold text-charcoal">
                        {item.name}
                      </h3>
                      <p className="text-xs text-charcoal/70">{item.scope}</p>
                    </div>
                    <span className="font-mono text-xs text-charcoal/60 sm:text-right whitespace-nowrap">
                      {item.location}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="bg-stone/40 border border-charcoal/10 rounded-[2px] p-6 sm:p-8 space-y-5">
                <span className="text-xs uppercase tracking-widest font-semibold text-orange">
                  Satisfied Clients
                </span>
                <h3 className="font-heading text-xl font-bold text-charcoal">
                  Organizations we&apos;ve delivered for.
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-charcoal/85">
                  {satisfiedClients.map((client) => (
                    <li
                      key={client}
                      className="flex items-center gap-2.5 border-b border-charcoal/10 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-orange flex-shrink-0" />
                      <span>{client}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-charcoal text-paper rounded-[2px] p-6 sm:p-8 space-y-4">
                <span className="text-xs uppercase tracking-widest font-semibold text-orange">
                  Pan-India Footprint
                </span>
                <p className="font-heading text-lg font-bold text-paper">
                  Projects completed across 7 major commercial hubs.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {deploymentCities.map((city) => (
                    <span
                      key={city}
                      className="text-xs font-mono px-2.5 py-1 rounded-[2px] bg-paper/10 text-silver border border-paper/10"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CTABand />
    </div>
  );
}

