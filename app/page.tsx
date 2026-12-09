import Image from "next/image";
import Link from "next/link";
import { SubscribeForm } from "@/components/forms";
import { SignalCard } from "@/components/graphics";
import { ComparisonTable, FaqList, Section, SupporterGrid } from "@/components/sections";
import { Arrow, ButtonLink, Container, CTASection, SectionHeading } from "@/components/ui";
import { measures } from "@/lib/site";

const facts = [
  { value: "24+ hrs", label: "of continuous monitoring by design" },
  { value: "0", label: "catheters, probes, or anesthesia" },
  { value: "3", label: "granted patents: US, Europe, Brazil" },
  { value: "$2M", label: "seed round closed October 2026" },
];

const steps = [
  {
    n: "01",
    title: "Transmit",
    body: "Small transducers placed on the skin send low-pressure sound waves toward the esophagus.",
  },
  {
    n: "02",
    title: "Listen",
    body: "An empty esophagus is collapsed. A bolus distends it and returns a distinct acoustic signature.",
  },
  {
    n: "03",
    title: "Characterize",
    body: "Sensing at several planes separates reflux from swallowing and quantifies every event.",
  },
];

const audiences = [
  {
    href: "/partners",
    kicker: "For investors and partners",
    title: "A patented device, funded through clinical validation.",
    body: "Protected in three jurisdictions, with a $2 million seed round closed in October 2026 to fund multi-center clinical validation.",
    image: "/photos/engineering-bench.jpg",
    alt: "Engineers testing an electronic prototype at a lab bench",
  },
  {
    href: "/clinicians",
    kicker: "For clinicians",
    title: "Objective reflux data from the patient's own day.",
    body: "Built with gastroenterologists and otolaryngologists to link events to symptoms without a catheter.",
    image: "/photos/clinical-review.jpg",
    alt: "Clinicians reviewing information together on a tablet",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-mist">
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <h1 className="text-[2.75rem] font-semibold leading-[1.04] text-ink sm:text-[4.25rem]">
              A reflux test that stays outside the body.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              RefloDx is developing SondeFlux™, a wearable ultrasound device
              designed to detect reflux in the upper esophagus over a full day
              at home, without a catheter through the nose.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/technology">
                How it works <Arrow />
              </ButtonLink>
              <ButtonLink href="/partners" variant="secondary">
                For investors and partners
              </ButtonLink>
            </div>
            <p className="mt-9 flex items-center gap-3 text-sm text-ink-soft">
              <Image src="/brand/nsf.png" alt="" width={36} height={36} className="h-9 w-9" />
              Supported by the National Science Foundation
            </p>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] sm:aspect-[5/5.2] lg:ml-auto lg:max-w-[540px]">
            <Image
              src="/photos/clinician-tablet.jpg"
              alt="A physician reviewing information on a tablet"
              fill
              priority
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover object-[62%_center]"
            />
          </div>
        </Container>
      </section>

      {/* Facts */}
      <section className="border-y border-line bg-white">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`py-9 pr-6 lg:py-11 ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""} ${i % 2 === 1 ? "border-l border-line pl-6 lg:pl-8" : ""}`}
              >
                <dd className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{f.value}</dd>
                <dt className="mt-2 max-w-[14rem] text-sm leading-snug text-ink-soft">{f.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Problem */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/photos/consultation.jpg"
              alt="A physician talking with a patient in a bright clinic"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="The problem"
              title="The standard reflux test is a tube passed through the nose."
              lead="Reflux is linked to respiratory distress, airway disease, poor growth, and trouble swallowing. Yet confirming it still means a catheter study that is costly, invasive, and often inconclusive, or a trial of medication with no objective data at all."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Catheters introduce artifact",
                "Often needs hospital observation",
                "May involve anesthesia",
                "Symptom links rely on caregiver notes",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-xl border border-line bg-mist px-4 py-3 text-sm font-medium text-ink">
                                    {t}
                </li>
              ))}
            </ul>
            <Link href="/lpr" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">
              Why LPR is hard to diagnose <Arrow />
            </Link>
          </div>
        </div>
      </Section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-night">
        <Container className="relative py-20 sm:py-28">
          <SectionHeading
            tone="dark"
            eyebrow="How SondeFlux works"
            title="Sound waves in, a readable signal back."
            lead="Unlike ultrasound imaging, SondeFlux does not form pictures or need a trained operator. That is what allows a small, portable system."
          />
          <div className="mt-12 max-w-xl">
            <SignalCard />
          </div>
          <ol className="mt-4 grid gap-4 lg:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                <h3 className="text-2xl font-semibold text-white">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {measures.map((m) => (
              <div key={m.name} className="rounded-3xl border border-white/10 p-6">
                <h3 className="font-display text-lg font-semibold text-white">{m.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{m.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/technology" variant="onDark">
              Explore the technology <Arrow />
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Comparison */}
      <Section>
        <SectionHeading
          eyebrow="A different approach"
          title="How it compares with what clinicians use today."
        />
        <div className="mt-12">
          <ComparisonTable />
        </div>
      </Section>

      {/* Audiences */}
      <Section tone="mist">
        <SectionHeading eyebrow="Who we work with" title="Who this site is for." />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {audiences.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="group overflow-hidden rounded-[2rem] border border-line bg-white"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={a.image}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold leading-tight text-ink">{a.kicker}</h3>
                <p className="mt-2 text-lg font-medium leading-snug text-ink">{a.title}</p>
                <p className="mt-3 leading-relaxed text-ink-soft">{a.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Learn more <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Credibility */}
      <Section>
        <SectionHeading
          eyebrow="Backed by"
          title="Backed by the National Science Foundation and the State of Utah."
          lead="RefloDx has advanced on competitive, non-dilutive awards and close ties to the University of Utah's academic medical center."
        />
        <div className="mt-12">
          <SupporterGrid />
        </div>
      </Section>

      {/* FAQ + updates */}
      <Section tone="mist">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="Common questions." />
            <div className="mt-10 rounded-3xl border border-line bg-white p-7">
              <h3 className="font-display text-lg font-semibold text-ink">Updates by email</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Occasional updates on clinical studies, funding, and regulatory milestones.
              </p>
              <div className="mt-5">
                <SubscribeForm />
              </div>
            </div>
          </div>
          <FaqList limit={4} />
        </div>
      </Section>

      <CTASection />
    </>
  );
}
