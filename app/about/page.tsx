import type { Metadata } from "next";
import Image from "next/image";
import { PeopleGrid, Section, SupporterGrid } from "@/components/sections";
import { CTASection, PageHero, SectionHeading } from "@/components/ui";
import { advisorySpecialties, board, leadership } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "RefloDx set out in 2015 to develop better diagnostic devices that allow earlier interventions, better experiences, and better lives.",
};

const timeline = [
  {
    when: "2015",
    t: "RefloDx is founded",
    d: "Four founders with engineering backgrounds set out to build better diagnostic devices.",
  },
  {
    when: "Origins",
    t: "Spun out of the University of Utah",
    d: "The company emerges from the Center for Medical Innovation and keeps close ties to the university's academic medical center.",
  },
  {
    when: "Discovery",
    t: "A problem observed in the clinic",
    d: "Working alongside clinicians, the team sees the burden of MII-pH monitoring and commits to a non-invasive alternative.",
  },
  {
    when: "Support",
    t: "State of Utah backing",
    d: "USTAR's business accelerator and a Technology Acceleration Program (TAP) grant help fund feasibility work.",
  },
  {
    when: "Protection",
    t: "Patents granted",
    d: "The SondeFlux method and device are patented in the United States, Europe, and Brazil.",
  },
  {
    when: "Today",
    t: "NSF SBIR Phase II",
    d: "A National Science Foundation SBIR Phase II award supports continued development.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About RefloDx"
        title="Better diagnostics, better lives."
        lead="We set out in 2015 to develop diagnostic devices that allow earlier interventions and better experiences for patients, and better information for the clinicians who care for them."
      />

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="An R&D company at its core."
              lead="Through collaboration with clinicians, we saw the problems with the so-called gold standard for detecting reflux. Its highly invasive nature put us on a path to devices that are non-invasive and still give clinicians quantitative data."
            />
            <p className="reveal mt-6 leading-relaxed text-ink-soft">
              Our founders bring engineering depth across electrical, computer,
              mechanical, chemical, and biomedical disciplines, along with
              experience in medicine, material science, medical device design,
              and regulatory affairs. Working on an early-stage budget, the
              team has reached significant milestones by identifying unknowns
              quickly and drawing on the capabilities of the University of
              Utah and the State of Utah.
            </p>
          </div>
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-[4/4.4]">
            <Image
              src="/photos/engineering-bench.jpg"
              alt="Engineers testing an electronic prototype at a lab bench"
              fill
              sizes="(min-width: 1024px) 500px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Milestones" title="How we got here." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {timeline.map((m) => (
            <li key={m.t} className="reveal relative rounded-3xl border border-line bg-white p-8">
              <span className="inline-block rounded-full bg-lilac px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                {m.when}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-ink">{m.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{m.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading eyebrow="Leadership" title="The team." />
        <div className="mt-12">
          <PeopleGrid people={leadership} />
        </div>
        <h3 className="reveal mt-16 text-xs font-semibold uppercase tracking-[0.18em] text-ink-mute">Board</h3>
        <div className="mt-5">
          <PeopleGrid people={board} />
        </div>
        <h3 className="reveal mt-16 text-xs font-semibold uppercase tracking-[0.18em] text-ink-mute">
          Clinical advisory board specialties
        </h3>
        <ul className="reveal mt-5 flex flex-wrap gap-2.5">
          {advisorySpecialties.map((s) => (
            <li key={s} className="rounded-full border border-line bg-mist px-5 py-2.5 text-sm font-medium text-ink">
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="Partners"
          title="Proud to be supported by."
          lead="RefloDx is supported by the National Science Foundation and the State of Utah, and has been supported by USTAR."
        />
        <div className="mt-12">
          <SupporterGrid />
        </div>
      </Section>

      <CTASection />
    </>
  );
}
