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
    d: "Four founders with engineering backgrounds spin out of the University of Utah's Center for Medical Innovation.",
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
    when: "2023",
    t: "NSF Phase II award",
    d: "A $1 million National Science Foundation Phase II award supports continued development.",
  },
  {
    when: "2026",
    t: "$2 million seed round",
    d: "Financing closes to complete development and run a multi-center clinical validation study.",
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
              title="An engineering company that started in the clinic."
              lead="Through collaboration with clinicians, we saw the problems with the so-called gold standard for detecting reflux. Its highly invasive nature put us on a path to devices that are non-invasive and still give clinicians quantitative data."
            />
            <p className="mt-6 leading-relaxed text-ink-soft">
              Our founders bring engineering depth across electrical, computer,
              mechanical, chemical, and biomedical disciplines, along with
              experience in medicine, material science, medical device design,
              and regulatory affairs. Working on an early-stage budget, the
              team has reached significant milestones by identifying unknowns
              quickly and drawing on the capabilities of the University of
              Utah and the State of Utah.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-[4/4.4]">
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
        <SectionHeading eyebrow="Milestones" title="Company history." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((m) => (
            <li key={m.t} className="relative rounded-3xl border border-line bg-white p-8">
              <h3 className="text-xl font-semibold text-ink">
                {/^\d{4}$/.test(m.when) && <span className="text-brand">{m.when}. </span>}
                {m.t}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{m.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading eyebrow="Leadership" title="Team." />
        <div className="mt-12">
          <PeopleGrid people={leadership} />
        </div>
        <h3 className="mt-16 text-2xl font-semibold text-ink">Board</h3>
        <div className="mt-5">
          <PeopleGrid people={board} />
        </div>
        <h3 className="mt-16 text-2xl font-semibold text-ink">Clinical advisory board</h3>
        <p className="mt-2 text-ink-soft">Physician advisors in four specialties.</p>
        <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {advisorySpecialties.map((s) => (
            <li key={s} className="border-b border-line py-3 text-ink">
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="Partners"
          title="Supporters."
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
