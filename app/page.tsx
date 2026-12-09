import Image from "next/image";
import Link from "next/link";
import { SubscribeForm } from "@/components/forms";
import { SensingDiagram, SignalFigure } from "@/components/graphics";
import { ComparisonTable, FaqList, Section, SupporterGrid } from "@/components/sections";
import { Arrow, ButtonLink, Container, CTASection, Eyebrow, SectionHeading } from "@/components/ui";
import { measures } from "@/lib/site";

const facts = [
  { value: "24+ hours", label: "Continuous monitoring the device is designed for" },
  { value: "No catheter", label: "Transducers sit on the skin. No probe, no anesthesia" },
  { value: "3 patents", label: "Granted in the United States, Europe, and Brazil" },
  { value: "$2M seed", label: "Closed October 2026 to fund clinical validation" },
];

const steps = [
  {
    title: "Transmit",
    body: "Small transducers on the skin send low-pressure sound waves toward the esophagus.",
  },
  {
    title: "Listen",
    body: "An empty esophagus is collapsed. A bolus distends it, and the reflected signal changes in a recognizable way.",
  },
  {
    title: "Characterize",
    body: "Sensing at several planes separates reflux from swallowing and describes each event.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-ink">
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="flex flex-col">
            <Eyebrow numbered={false}>SondeFlux™ · Investigational device</Eyebrow>
            <h1 className="mt-8 text-[2.9rem] leading-[1.02] text-ink sm:text-[5rem]">
              A reflux test that stays <em>outside</em> the body.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              RefloDx is developing SondeFlux, a wearable ultrasound device
              designed to detect reflux in the upper esophagus over a full day
              at home, without a catheter through the nose.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/technology">
                How it works <Arrow />
              </ButtonLink>
              <ButtonLink href="/partners" variant="secondary">
                For investors and partners
              </ButtonLink>
            </div>
          </div>
          <div className="lg:border-l lg:border-line lg:pl-12">
            <SensingDiagram />
          </div>
        </Container>
      </section>

      {/* Facts */}
      <section className="border-b border-ink">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.value}
                className={`py-8 pr-6 ${i % 2 === 1 ? "border-l border-line pl-6" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}`}
              >
                <dd className="font-display text-[1.75rem] leading-tight text-ink sm:text-[2.1rem]">{f.value}</dd>
                <dt className="mt-2 max-w-[15rem] text-sm leading-snug text-ink-soft">{f.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Problem */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="The problem"
              title="The standard reflux test is a tube passed through the nose."
            />
            <div className="mt-7 max-w-xl space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
              <p>
                Reflux into the upper esophagus is linked to chronic cough,
                hoarseness, airway disease, and trouble swallowing. Confirming
                it means a catheter study that many patients cannot tolerate
                and most never get offered.
              </p>
              <p>
                The usual alternative is to prescribe medication and see what
                happens. That leaves the physician without objective data and
                the patient without a clear answer.
              </p>
            </div>
            <Link
              href="/lpr"
              className="mt-8 inline-flex items-center gap-2 border-b border-ink py-1 text-sm font-medium text-ink hover:border-signal hover:text-signal"
            >
              Why LPR is hard to diagnose <Arrow />
            </Link>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/photos/consultation.jpg"
                alt="A physician talking with a patient in a clinic"
                fill
                sizes="(min-width: 1024px) 620px, 100vw"
                className="photo object-cover"
              />
            </div>
            <figcaption className="mt-3 font-mono text-[0.68rem] text-ink-mute">
              Most patients with throat and voice symptoms are treated without an objective reflux test.
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* How it works */}
      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="How it works"
              title="Sound waves in, a readable signal back."
              lead="SondeFlux does not form images, so it needs no sonographer and no image processing. That is what makes a small wearable possible."
            />
            <div className="mt-10">
              <SignalFigure />
            </div>
          </div>
          <div>
            <ol>
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink py-6 last:border-b">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-2xl text-ink">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <h3 className="mt-12 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-mute">
              What each event is described by
            </h3>
            <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
              {measures.map((m) => (
                <div key={m.name} className="border-t border-line py-4">
                  <dt className="font-medium text-ink">{m.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{m.body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <ButtonLink href="/technology" variant="secondary">
                More on the technology <Arrow />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Comparison */}
      <Section>
        <SectionHeading eyebrow="Comparison" title="How it compares with what clinicians use today." />
        <div className="mt-12">
          <ComparisonTable />
        </div>
      </Section>

      {/* Audiences */}
      <section className="border-y border-ink">
        <Container className="grid lg:grid-cols-2">
          {[
            {
              href: "/partners",
              kicker: "Investors and partners",
              title: "A patented device, funded through clinical validation.",
              body: "A $2 million seed round closed in October 2026. Blinded validation data from a multi-center study is expected in 2027.",
              image: "/photos/engineering-bench.jpg",
              alt: "Engineers testing an electronic prototype at a lab bench",
            },
            {
              href: "/clinicians",
              kicker: "Clinicians",
              title: "Objective reflux data from the patient's own day.",
              body: "Developed with laryngologists, gastroenterologists, and speech-language pathologists at three academic centers.",
              image: "/photos/clinical-review.jpg",
              alt: "Clinicians reviewing information together",
            },
          ].map((a, i) => (
            <Link
              key={a.href}
              href={a.href}
              className={`group block py-14 ${i === 0 ? "border-b border-line lg:border-b-0 lg:border-r lg:border-ink lg:pr-12" : "lg:pl-12"}`}
            >
              <Eyebrow>{a.kicker}</Eyebrow>
              <h2 className="mt-4 max-w-md text-[1.9rem] leading-[1.12] text-ink sm:text-[2.25rem]">{a.title}</h2>
              <p className="mt-4 max-w-md leading-relaxed text-ink-soft">{a.body}</p>
              <div className="relative mt-8 aspect-[16/9] overflow-hidden">
                <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="photo object-cover" />
              </div>
              <span className="mt-6 inline-flex items-center gap-2 border-b border-ink py-1 text-sm font-medium text-ink group-hover:border-signal group-hover:text-signal">
                Read more <Arrow />
              </span>
            </Link>
          ))}
        </Container>
      </section>

      {/* Support */}
      <Section>
        <SectionHeading
          eyebrow="Funding and support"
          title="Backed by the National Science Foundation and the State of Utah."
          lead="RefloDx spun out of the University of Utah's Center for Medical Innovation and advanced on competitive federal and state awards before raising its seed round."
        />
        <div className="mt-12">
          <SupporterGrid />
        </div>
      </Section>

      {/* FAQ + updates */}
      <Section tone="mist">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Questions" title="Common questions." />
            <div className="mt-10 border-t border-ink pt-6">
              <h3 className="font-medium text-ink">Updates by email</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Clinical, funding, and regulatory news. A few times a year.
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
