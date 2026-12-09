import Image from "next/image";
import { faqs, patents, supporters, type Person } from "@/lib/site";
import { Container } from "./ui";

const rows: { label: string; values: [string, string, string, string] }[] = [
  {
    label: "How it is done",
    values: [
      "External transducers on the skin",
      "Wire probe passed through the nose",
      "Catheter passed through the nose",
      "Trial of medication",
    ],
  },
  {
    label: "Invasive",
    values: ["No", "Yes", "Yes", "No"],
  },
  {
    label: "Setting",
    values: [
      "Home, during normal life",
      "Often hospital observation",
      "Often hospital observation, may involve anesthesia",
      "Home",
    ],
  },
  {
    label: "Objective event data",
    values: [
      "Direction, duration, frequency, magnitude",
      "Acid exposure only",
      "Yes, with probe-related artifact",
      "None. Relies on reported symptoms",
    ],
  },
  {
    label: "Monitoring window",
    values: ["24+ hours", "Typically 24 hours", "Typically 24 hours", "Weeks of observation"],
  },
];

const cols = ["SondeFlux™ (in development)", "pH probe study", "Combined pH / MII study", "Empiric treatment"];

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto border-y border-ink">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <caption className="sr-only">
          How SondeFlux is designed to compare with current approaches to reflux diagnosis
        </caption>
        <thead>
          <tr>
            <th className="w-[17%]" />
            {cols.map((c, i) => (
              <th
                key={c}
                scope="col"
                className={`px-5 py-4 align-bottom text-[0.9rem] font-medium ${
                  i === 0 ? "bg-ink text-paper" : "text-ink"
                }`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-line">
              <th scope="row" className="px-0 py-4 pr-5 font-mono text-[0.68rem] font-normal uppercase tracking-[0.12em] text-ink-mute">
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td
                  key={i}
                  className={`px-5 py-4 leading-snug ${i === 0 ? "bg-mist font-medium text-ink" : "text-ink-soft"}`}
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line py-4 font-mono text-[0.68rem] leading-relaxed text-ink-mute">
        The SondeFlux column describes design goals for an investigational
        device, not established performance. Characteristics of current methods
        are general and vary by institution and patient.
      </p>
    </div>
  );
}

export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="border-t border-ink">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[1.3rem] leading-snug text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden
              className="shrink-0 font-mono text-lg text-signal transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function SupporterGrid() {
  return (
    <ul className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
      {supporters.map((s, i) => (
        <li key={s.name} className={`border-b border-line py-7 sm:pr-8 lg:border-b-0 ${i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""}`}>
          <div className="flex h-14 items-center">
            {s.logo ? (
              <Image src={s.logo} alt="" width={120} height={120} className="h-14 w-auto object-contain mix-blend-multiply" />
            ) : (
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-mute">
                {s.name === "State of Utah" ? "Grant" : "Origin"}
              </span>
            )}
          </div>
          <h3 className="mt-4 font-display text-xl text-ink">{s.name}</h3>
          <p className="mt-1 text-sm leading-snug text-ink-soft">{s.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function PatentList() {
  return (
    <ul className="border-t border-ink">
      {patents.map((p) => (
        <li key={p.id} className="grid grid-cols-[8rem_1fr] items-baseline gap-4 border-b border-line py-5 sm:grid-cols-[14rem_1fr_auto]">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-mute">{p.region}</span>
          <span className="font-display text-2xl tabular-nums text-ink">{p.id}</span>
          <span className="hidden text-sm text-ink-soft sm:block">Granted</span>
        </li>
      ))}
    </ul>
  );
}

export function PeopleGrid({ people }: { people: Person[] }) {
  return (
    <ul className="border-t border-ink">
      {people.map((p) => (
        <li key={p.name} className="grid gap-5 border-b border-line py-8 sm:grid-cols-[7rem_1fr] lg:grid-cols-[7rem_17rem_1fr] lg:gap-8">
          {p.photo ? (
            <Image src={p.photo} alt={`Portrait of ${p.name}`} width={480} height={480} className="photo h-28 w-28 object-cover grayscale" />
          ) : (
            <span aria-hidden className="grid h-28 w-28 place-items-center bg-mist font-display text-3xl text-ink-mute">
              {p.name
                .split(",")[0]
                .split(" ")
                .map((w) => w[0])
                .filter((_, i, a) => i === 0 || i === a.length - 1)
                .join("")}
            </span>
          )}
          <div>
            <h3 className="font-display text-2xl leading-tight text-ink">{p.name}</h3>
            <p className="mt-1 text-sm text-ink-soft">{p.role}</p>
            {p.linkedin && (
              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block border-b border-ink font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink hover:border-signal hover:text-signal"
              >
                LinkedIn
                <span className="sr-only"> profile of {p.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
          {p.bio && <p className="max-w-2xl leading-relaxed text-ink-soft sm:col-span-2 lg:col-span-1">{p.bio}</p>}
        </li>
      ))}
    </ul>
  );
}

export function Section({
  children,
  tone = "white",
  id,
}: {
  children: React.ReactNode;
  tone?: "white" | "mist";
  id?: string;
}) {
  return (
    <section id={id} className={tone === "mist" ? "border-y border-ink bg-mist" : ""}>
      <Container className="py-16 sm:py-24">{children}</Container>
    </section>
  );
}
