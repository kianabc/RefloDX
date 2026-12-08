import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/forms";
import { Section } from "@/components/sections";
import { Arrow, ButtonLink, Check, PageHero, SectionHeading } from "@/components/ui";
import { advisorySpecialties, measures } from "@/lib/site";

export const metadata: Metadata = {
  title: "For clinicians",
  description:
    "SondeFlux is being developed with gastroenterologists and otolaryngologists to provide objective reflux data without a catheter.",
};

const goals = [
  "Quantitative data on the frequency, duration, and volume of reflux",
  "Enough recording time to judge whether events are excessive",
  "Event timing that can be linked to symptoms and signs of illness",
  "A study patients can complete at home, without a nasal catheter",
];

export default function Clinicians() {
  return (
    <>
      <PageHero
        eyebrow="For clinicians"
        title="The data you want from an MII-pH study. None of the tubing."
        lead="SondeFlux grew out of clinicians' frustration with catheter-based monitoring. It is being designed to capture objective reflux data in the place symptoms actually occur."
      >
        <ButtonLink href="#collaborate">
          Collaborate with us <Arrow />
        </ButtonLink>
        <ButtonLink href="/technology" variant="secondary">
          How it works
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/photos/clinical-review.jpg"
              alt="Clinicians reviewing information together"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Design goals"
              title="A procedure built around the clinical question."
              lead="Is reflux excessive, and is it linked to this patient's symptoms? SondeFlux is being developed to help answer both."
            />
            <ul className="reveal mt-8 space-y-4">
              {goals.map((g) => (
                <li key={g} className="flex gap-3 leading-relaxed text-ink-soft">
                  <Check />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Intended outputs" title="What each study is designed to report." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {measures.map((m) => (
            <div key={m.name} className="reveal rounded-3xl border border-line bg-white p-7">
              <h3 className="text-xl font-semibold text-ink">{m.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Clinical advisory board"
              title="Guided by practicing specialists."
              lead="Our physician mentors have shaped customer discovery and feasibility work, and opened access to the clinical environment for hypothesis testing."
            />
            <ul className="reveal mt-8 grid grid-cols-2 gap-3">
              {advisorySpecialties.map((s) => (
                <li key={s} className="rounded-2xl border border-line bg-mist px-5 py-4 font-display font-semibold text-ink">
                  {s}
                </li>
              ))}
            </ul>
            <p className="reveal mt-8 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-ink-soft">
              SondeFlux is investigational. It is not available for clinical
              use, and nothing here is intended to guide patient care.
            </p>
          </div>
          <div id="collaborate" className="reveal scroll-mt-28 rounded-[2rem] border border-line bg-mist p-7 sm:p-10">
            <h2 className="text-2xl font-semibold text-ink">Interested in collaborating?</h2>
            <p className="mb-7 mt-2 text-ink-soft">
              Tell us about your practice or research and we will follow up.
            </p>
            <ContactForm defaultType="Clinician or researcher" />
          </div>
        </div>
      </Section>
    </>
  );
}
