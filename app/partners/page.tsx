import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/forms";
import { PatentList, Section, SupporterGrid } from "@/components/sections";
import { Arrow, ButtonLink, PageHero, SectionHeading } from "@/components/ui";
import { collaborators, investors } from "@/lib/site";

export const metadata: Metadata = {
  title: "For investors and partners",
  description:
    "RefloDx is developing a patented, non-invasive reflux diagnostic, backed by a $2 million seed round, NSF awards, and close ties to the University of Utah.",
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
    t: "Funded through validation",
    d: "A $2 million seed round closed in October 2026, on top of NSF Phase I and Phase II awards, to complete development and a multi-center validation study.",
  },
  {
    t: "Leading clinical collaborators",
    d: "Laryngologists, gastroenterologists, and speech-language pathologists at the University of Utah, Mass General Brigham, and the Medical College of Wisconsin.",
  },
  {
    t: "Experienced leadership",
    d: "Led by Gregory Critchfield, M.D., former president of Myriad Genetic Laboratories and CEO of Sera Prognostics through its IPO, with an engineering-led founding team.",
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

      <section className="relative overflow-hidden bg-night">
        <div aria-hidden className="chart-grid-dark absolute inset-0" />
        <div className="relative mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading
            tone="dark"
            eyebrow="The opportunity"
            title="Most patients are treated on a presumption."
            lead="Clinical consensus now recommends objective evidence of reflux before long-term drug treatment. The best current test is an invasive catheter that few patients can access."
          />
          <dl className="mt-14 grid gap-4 lg:grid-cols-3">
            {[
              { v: "15–25M", l: "people in the U.S. see a physician each year for persistent throat and voice symptoms (estimated)" },
              { v: "<5%", l: "of patients have access to current catheter-based reflux testing" },
              { v: "$70B", l: "estimated 2026 U.S. healthcare expense to work up symptoms and treat LPR" },
            ].map((x) => (
              <div key={x.v} className="reveal rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                <dd className="font-display text-5xl font-semibold text-white">{x.v}</dd>
                <dt className="mt-3 text-sm leading-relaxed text-white/65">{x.l}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs text-white/45">
            Figures as cited, with references, in the RefloDx press release of October 22, 2026.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Seed round, October 2026"
              title="$2 million to reach blinded validation."
              lead="Proceeds complete device and algorithm development and fund a multi-center clinical study, with blinded validation data expected in 2027. Successful validation is intended to support a future FDA marketing submission and pursuit of reimbursement codes."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="reveal rounded-3xl border border-line bg-mist p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">Investors</h3>
              <ul className="mt-4 space-y-2.5 font-display font-semibold text-ink">
                {investors.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-3xl border border-line bg-mist p-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">Clinical collaborators</h3>
              <ul className="mt-4 space-y-2.5 font-display font-semibold text-ink">
                {collaborators.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>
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
          title="Backed by competitive, non-dilutive awards too."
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
