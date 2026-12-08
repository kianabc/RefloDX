import type { Metadata } from "next";
import Image from "next/image";
import { ComparisonTable, FaqJsonLd, FaqList, Section } from "@/components/sections";
import { CTASection, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Why LPR is hard to diagnose",
  description:
    "Laryngopharyngeal reflux is common and consequential, yet current diagnostic methods are invasive, costly, and often inconclusive.",
};

const complications = [
  "Respiratory distress",
  "Upper airway disease",
  "Lower tract airway disease",
  "Poor growth",
  "Malnutrition",
  "Trouble swallowing",
  "Excessive vomiting",
];

const gaps = [
  {
    t: "Invasive",
    d: "pH probe and pH/MII studies rely on a wire or catheter passed through the nose, which can itself introduce artifact.",
  },
  {
    t: "Costly",
    d: "Studies frequently require hospital observation and, for some patients, anesthesia.",
  },
  {
    t: "Often inconclusive",
    d: "Results can lack quantifiable data that tie symptoms to reflux events, and depend on caregivers' subjective observations.",
  },
];

export default function Lpr() {
  return (
    <>
      <PageHero
        eyebrow="The clinical need"
        title="Everyone refluxes. The question is how much, and when."
        lead="Laryngopharyngeal reflux (LPR) is the retrograde entry of gastric contents into the upper esophagus. It is a normal physiologic event. In excess, it is associated with serious complications."
      />

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="What is at stake"
              title="Associated with complications well beyond heartburn."
              lead="Early detection and characterization of reflux events can guide treatment. Today there is no affordable, non-invasive tool for it."
            />
            <ul className="reveal mt-8 flex flex-wrap gap-2.5">
              {complications.map((c) => (
                <li key={c} className="rounded-full border border-line bg-mist px-4 py-2 text-sm font-medium text-ink">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/photos/clinic-office.jpg"
              alt="A physician listening to a patient in a clinic office"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="The gap"
          title="Three problems with how reflux is confirmed today."
          lead="Current options are conventional pH probe studies, combined pH and multichannel intraluminal impedance (MII) studies, or empiric treatment with medication."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {gaps.map((g, i) => (
            <div key={g.t} className="reveal rounded-3xl border border-line bg-white p-8">
              <span className="font-display text-sm font-semibold text-signal">0{i + 1}</span>
              <h3 className="mt-5 text-2xl font-semibold text-ink">{g.t}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{g.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="A different approach"
          title="What a non-invasive alternative could change."
          lead="SondeFlux is being developed to provide standardized, objective evidence that correlates symptoms with LPR, from a home setting."
        />
        <div className="mt-12">
          <ComparisonTable />
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Questions" title="Frequently asked." />
        <div className="mt-12">
          <FaqList />
        </div>
        <FaqJsonLd />
      </Section>

      <CTASection />
    </>
  );
}
