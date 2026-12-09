import { Metadata } from "next";
import Container, { Section } from "@/components/Container";
import RevealTitle from "@/components/RevealTitle";
import Button from "@/components/Button";
import StatBar from "@/components/StatBar";
import CallbackForm from "@/components/CallbackForm";
import CTABand from "@/components/CTABand";
import { TransitionLink } from "@/components/PageTransition";
import { contactContent } from "@/content/contact";
import { constructMetadata } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dreamzinteriorspune.in";

export const metadata: Metadata = constructMetadata({
  title: "Commercial Interiors in Pune — Modular Workstations & Turnkey Office Fit-Outs",
  description:
    "Looking for commercial interiors in Pune? Headquartered in Chinchwad (PCMC), Dreamz Interiors delivers modular workstations, cabin furniture, and turnkey office interiors across Baner, Kharadi, Balewadi, Hinjewadi, and Pune.",
  path: "/commercial-interiors-pune",
  absoluteTitle: true,
  keywords: [
    "commercial interiors in Pune",
    "commercial interior designers in Pune",
    "office furniture Pune",
    "modular workstations Pune",
    "turnkey office fit-out Pune",
    "office interiors Baner Kharadi Hinjewadi PCMC",
  ],
});

const puneCorridors = [
  {
    zone: "Baner & Balewadi",
    highlights: [
      "One Place, Baner — 3 floors (500 workstations each floor; 1,500 total)",
      "Antaya, Balewadi — 12-floor IT building deployment",
    ],
    focus: "High-density modular workstations, acoustic glass partitions, conference rooms, and executive cabins.",
  },
  {
    zone: "Kharadi, Viman Nagar & Magarpatta",
    highlights: [
      "Al Monte IT Office, Kharadi — 20,000 sq. ft. fit-out",
      "Kalyani Nagar & Eastern IT Corridor deployments",
    ],
    focus: "Enterprise IT floor plates, boardroom & training tables, reception counters, and full-height storage.",
  },
  {
    zone: "Chinchwad, PCMC & Hinjewadi",
    highlights: [
      "Pune Headquarters — Techno Center, PCMC Link Rd., Chinchwad",
      "Xolopak Office — 10,000 sq. ft. corporate office in Pune",
    ],
    focus: "Rapid local dispatch, MD & cabin tables, industrial & tech park office furniture, and direct site crews.",
  },
];

const furniturePortfolio = [
  "Modular Office Workstations (Straight & Curvilinear)",
  "Aluminium Frame Soft Board Panel Workstations",
  "Acrylic, Marker & Soft Board Partition Panels",
  "Sandwich Glass Panel Workstations",
  "Executive Cabin Tables & MD Tables",
  "Conference, Boardroom & Meeting Tables",
  "Custom Reception Counters & Service Counters",
  "Training Room Tables & Ergonomic Seating",
  "Lockable Pedestals, Full-Height Storages & Lockers",
];

export default function CommercialInteriorsPunePage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Commercial Interiors & Office Furniture in Pune",
    provider: {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#organization`,
      name: "Dreamz Interiors",
      telephone: contactContent.phone.e164,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Techno Center, PCMC Link Rd., Behind Gawade Petrol Pump, Chinchwad",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        postalCode: "411033",
        addressCountry: "IN",
      },
    },
    areaServed: [
      "Pune",
      "Pimpri-Chinchwad",
      "Baner",
      "Balewadi",
      "Kharadi",
      "Hinjewadi",
      "Magarpatta",
      "Viman Nagar",
      "Kalyani Nagar",
    ],
    serviceType: [
      "Commercial Interiors",
      "Modular Office Workstations",
      "Turnkey Office Fit-Outs",
      "Commercial Office Furniture",
    ],
    url: `${siteUrl}/commercial-interiors-pune`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <div className="pt-24 md:pt-32">
        {/* Hero */}
        <Section surface="paper" className="pt-8 md:pt-16 pb-12">
          <Container>
            <div className="max-w-4xl space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-widest font-semibold text-orange bg-orange/10 px-2.5 py-1 rounded-[2px] border border-orange/20">
                  Pune Commercial Interiors
                </span>
                <span className="text-xs font-mono text-charcoal/65">
                  HQ: Chinchwad, PCMC, Pune
                </span>
              </div>

              <RevealTitle as="h1" className="text-display font-extrabold text-charcoal">
                Commercial interiors &amp; modular workspaces in Pune.
              </RevealTitle>

              <p className="text-body-lg text-charcoal/80 max-w-2xl leading-relaxed">
                Headquartered in Chinchwad (PCMC), Dreamz Interiors plans, sources, delivers, and assembles commercial office furniture, modular workstations, and turnkey office interiors across Baner, Balewadi, Kharadi, Hinjewadi, and greater Pune.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href="#pune-callback" variant="primary" size="lg">
                  Request a Pune Site Consultation
                </Button>
                <Button href="/projects" variant="secondary" size="lg">
                  Explore Completed Projects
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        <StatBar />

        {/* Pune Corridors & Verified Deployments */}
        <Section surface="stone">
          <Container>
            <div className="max-w-2xl space-y-4 mb-12">
              <span className="text-xs uppercase tracking-widest font-semibold text-orange">
                Local Pune Execution
              </span>
              <RevealTitle as="h2" className="text-title-2 font-bold text-charcoal">
                Delivering across Pune&apos;s key commercial &amp; IT corridors.
              </RevealTitle>
              <p className="text-sm md:text-base text-charcoal/75 leading-relaxed">
                From multi-floor IT buildings in Baner and Balewadi to 20,000 sq. ft. enterprise offices in Kharadi, our Pune operations team manages end-to-end delivery and on-site installation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {puneCorridors.map((corridor) => (
                <div
                  key={corridor.zone}
                  className="bg-paper border border-charcoal/15 rounded-[2px] p-6 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <h3 className="font-heading text-xl font-bold text-charcoal">
                      {corridor.zone}
                    </h3>
                    <ul className="space-y-2 text-xs font-mono text-charcoal/80 border-t border-charcoal/10 pt-4">
                      {corridor.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-orange font-bold">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm text-charcoal/75 leading-relaxed pt-2">
                      {corridor.focus}
                    </p>
                  </div>
                  <TransitionLink
                    href="/projects"
                    className="text-xs font-heading font-semibold uppercase tracking-wider text-charcoal hover:text-orange transition-colors"
                  >
                    View Pune Case Studies →
                  </TransitionLink>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Full Modular Portfolio */}
        <Section surface="paper">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs uppercase tracking-widest font-semibold text-orange">
                  Product &amp; Fit-Out Scope
                </span>
                <RevealTitle as="h2" className="text-title-2 font-bold text-charcoal">
                  Everything required for an operational office floor.
                </RevealTitle>
                <p className="text-sm text-charcoal/75 leading-relaxed">
                  All furniture systems are backed by Dreamz Interiors&apos; 1-year direct warranty (excluding water and fire damage) and single-point assembly ownership.
                </p>
                <div className="pt-2 text-xs font-mono text-charcoal/70 space-y-1">
                  <p className="font-semibold text-charcoal">Pune Office Address:</p>
                  {contactContent.office.addressLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                  <p className="pt-1">Hours: {contactContent.hours.days} • {contactContent.hours.timeWindow}</p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {furniturePortfolio.map((item, idx) => (
                  <div
                    key={item}
                    className="bg-stone/40 border border-charcoal/10 rounded-[2px] p-4 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-orange pt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-charcoal">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* Direct Callback Form */}
        <Section surface="stone" id="pune-callback">
          <Container>
            <div className="max-w-3xl mx-auto">
              <CallbackForm className="bg-paper shadow-sm" />
            </div>
          </Container>
        </Section>

        <CTABand />
      </div>
    </>
  );
}
