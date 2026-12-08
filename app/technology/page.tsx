import type { Metadata } from "next";
import Image from "next/image";
import { SensingDiagram } from "@/components/graphics";
import { ComparisonTable, PatentList, Section } from "@/components/sections";
import { Arrow, ButtonLink, Check, CTASection, PageHero, SectionHeading } from "@/components/ui";
import { measures } from "@/lib/site";

export const metadata: Metadata = {
  title: "SondeFlux™ technology",
  description:
    "How SondeFlux uses low-pressure sound waves from external transducers to detect and characterize reflux events without imaging or a catheter.",
};

const workflow = [
  { t: "Fit", d: "Transducers are placed externally. No catheter, no sedation." },
  { t: "Live normally", d: "The portable system is designed to record continuously for 24 hours or more at home." },
  { t: "Review", d: "Clinicians receive event data to compare against symptoms and signs of illness." },
];

export default function Technology() {
  return (
    <>
      <PageHero
        eyebrow="SondeFlux™ technology"
        title="Ultrasound theory, without the imaging."
        lead="SondeFlux transmits low-pressure sound waves and analyzes what comes back to determine the physiologic state of the esophagus. No pictures to interpret. No probe to place."
      >
        <ButtonLink href="/contact">
          Request a technical briefing <Arrow />
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="The principle"
              title="A collapsed tube sounds different from a full one."
              lead="The esophagus is a lumen that stays collapsed when empty and expands when a bolus, a mix of solids and liquids, passes through. During a reflux event that change produces a specific acoustic signal that can be detected and characterized."
            />
            <ul className="reveal mt-8 space-y-4">
              {[
                "Multiple single-point transducers are placed externally at several locations, or transverse planes.",
                "Comparing the signal across planes reveals which way the bolus is moving.",
                "Reflux is differentiated from swallowing and other events in the esophagus.",
              ].map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-ink-soft">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <SensingDiagram />
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading
          eyebrow="What it is designed to measure"
          title="Four numbers clinicians have been missing."
          lead="Current methods often lack quantifiable data that correlate symptoms with reflux events. SondeFlux is being built to provide it."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {measures.map((m, i) => (
            <div key={m.name} className="reveal rounded-3xl border border-line bg-white p-7">
              <span className="font-display text-sm font-semibold text-signal">0{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold text-ink">{m.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:aspect-[4/4.6]">
            <Image
              src="/photos/electronics-lab.jpg"
              alt="An engineer inspecting a circuit board under a microscope"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Why not ultrasound imaging"
              title="Smaller, simpler, and made to be worn."
              lead="Traditional ultrasound imaging depends on image processing and a trained clinician watching the screen. By working from the reflected signal alone, SondeFlux is designed as a small portable system that can monitor and record continuously."
            />
            <ol className="reveal mt-10 space-y-3">
              {workflow.map((w, i) => (
                <li key={w.t} className="flex gap-5 rounded-2xl border border-line bg-mist p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand font-display text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">{w.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{w.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Compared with current methods" title="Where SondeFlux is designed to fit." />
        <div className="mt-12">
          <ComparisonTable />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Intellectual property"
          title="Patented in three jurisdictions."
          lead="The core method and device are protected by granted patents in the United States, Europe, and Brazil."
        />
        <div className="mt-12">
          <PatentList />
        </div>
      </Section>

      <CTASection title="Want the technical detail?" lead="We share deeper material with qualified investors, partners, and clinical collaborators." />
    </>
  );
}
