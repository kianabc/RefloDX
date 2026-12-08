import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/forms";
import { PatentList, Section, SupporterGrid } from "@/components/sections";
import { Arrow, ButtonLink, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "For investors and partners",
  description:
    "RefloDx is developing a patented, non-invasive reflux diagnostic, supported by an NSF SBIR Phase II award and close ties to the University of Utah.",
};

const thesis = [
  {
    t: "A clear unmet need",
    d: "There is no affordable, non-invasive tool for early detection and characterization of reflux. Current tests are invasive, costly, and often inconclusive.",
  },
  {
    t: "A defensible platform",
    d: "The method and device are protected by granted patents in the United States, Europe, and Brazil.",
  },
  {
    t: "A home-based model",
    d: "A small portable system, with no imaging and no operator, is designed to move testing out of the hospital.",
  },
  {
    t: "Capital-efficient progress",
    d: "Milestones to date have been reached on grants and competition awards, including NSF SBIR Phase II and a Utah TAP grant.",
  },
  {
    t: "Clinical guidance built in",
    d: "An advisory board spanning gastroenterology, otolaryngology, radiology, and echocardiography.",
  },
  {
    t: "An engineering-led team",
    d: "Founders with backgrounds across electrical, computer, mechanical, chemical, and biomedical engineering, plus regulatory affairs.",
  },
];

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="Investors & partners"
        title="A patented path to non-invasive reflux diagnostics."
        lead="RefloDx is an R&D company building SondeFlux™: an ultrasound-based system designed to replace catheter studies with objective data gathered at home."
      >
        <ButtonLink href="#inquire">
          Request materials <Arrow />
        </ButtonLink>
        <ButtonLink href="/about" variant="secondary">
          Meet the team
        </ButtonLink>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Why RefloDx" title="The case in six points." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {thesis.map((x, i) => (
            <div key={x.t} className="reveal rounded-3xl border border-line bg-white p-8 transition-colors hover:border-brand-soft">
              <span className="font-display text-sm font-semibold text-signal">0{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold text-ink">{x.t}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Intellectual property" title="Granted patents." />
        <div className="mt-12">
          <PatentList />
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Support to date"
          title="Validated by competitive, non-dilutive funding."
        />
        <div className="mt-12">
          <SupporterGrid />
        </div>
      </Section>

      <section className="border-t border-line bg-mist">
        <div className="mx-auto grid w-full max-w-[1200px] gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Utah med-tech"
              title="Rooted in the Wasatch Front."
              lead="RefloDx spun out of the University of Utah's Center for Medical Innovation and draws on a thriving regional network of entrepreneurs, regulatory experts, and engineers."
            />
            <div className="reveal relative mt-10 aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image
                src="/photos/salt-lake-valley.jpg"
                alt="Aerial view of the Salt Lake Valley beneath snow-covered mountains"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div id="inquire" className="reveal scroll-mt-28 self-start rounded-[2rem] border border-line bg-white p-7 sm:p-10">
            <h2 className="text-2xl font-semibold text-ink">Request investor or partner materials</h2>
            <p className="mb-7 mt-2 text-ink-soft">We respond to every qualified inquiry.</p>
            <ContactForm defaultType="Investor" />
          </div>
        </div>
      </section>
    </>
  );
}
