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
    <div className="overflow-x-auto rounded-3xl border border-line bg-white">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <caption className="sr-only">
          How SondeFlux is designed to compare with current approaches to reflux diagnosis
        </caption>
        <thead>
          <tr>
            <th className="w-[18%] p-5" />
            {cols.map((c, i) => (
              <th
                key={c}
                scope="col"
                className={`p-5 align-bottom font-display text-[0.95rem] font-semibold ${
                  i === 0 ? "rounded-t-2xl bg-brand text-white" : "text-ink"
                }`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={r.label} className="border-t border-line">
              <th scope="row" className="p-5 text-sm font-semibold text-ink">
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td
                  key={i}
                  className={`p-5 leading-snug ${
                    i === 0
                      ? `bg-lilac/70 font-medium text-brand-deep ${ri === rows.length - 1 ? "rounded-b-2xl" : ""}`
                      : "text-ink-soft"
                  }`}
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line px-5 py-4 text-xs leading-relaxed text-ink-mute">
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
    <div className="divide-y divide-line rounded-3xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 sm:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[1.05rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden
              className="shrink-0 text-2xl font-light leading-none text-brand transition-transform group-open:rotate-45"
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
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {supporters.map((s) => (
        <div key={s.name} className="flex flex-col rounded-2xl border border-line bg-white p-6">
          <div className="flex h-16 items-center">
            {s.logo ? (
              <Image
                src={s.logo}
                alt=""
                width={360}
                height={120}
                unoptimized={s.logo.endsWith(".svg")}
                className="max-h-16 w-auto max-w-full object-contain object-left"
              />
            ) : (
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-lilac font-display text-lg font-bold text-brand">
                {s.name
                  .split(" ")
                  .filter((w) => w.length > 2)
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </span>
            )}
          </div>
          <h3 className="mt-5 font-display text-base font-semibold text-ink">{s.name}</h3>
          <p className="mt-1 text-sm leading-snug text-ink-soft">{s.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function PatentList() {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {patents.map((p) => (
        <li key={p.id} className="rounded-2xl border border-line bg-white p-6">
          <p className="font-display text-xl font-semibold tabular-nums text-ink">{p.id}</p>
          <p className="mt-1 text-sm text-ink-soft">{p.region}, granted</p>
        </li>
      ))}
    </ul>
  );
}

export function PeopleGrid({ people }: { people: Person[] }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-2">
      {people.map((p) => (
        <li key={p.name} className="flex flex-col items-start gap-5 rounded-3xl sm:flex-row sm:gap-6 border border-line bg-white p-6 sm:p-7">
          {p.photo ? (
            <Image
              src={p.photo}
              alt={`Portrait of ${p.name}`}
              width={480}
              height={480}
              className="h-36 w-36 shrink-0 rounded-2xl border border-line object-cover sm:h-40 sm:w-40"
            />
          ) : (
            <span
              aria-hidden
              className="grid h-36 w-36 shrink-0 place-items-center rounded-2xl bg-lilac font-display text-4xl font-semibold text-brand sm:h-40 sm:w-40"
            >
              {p.name
                .split(",")[0]
                .split(" ")
                .map((w) => w[0])
                .filter((_, i, a) => i === 0 || i === a.length - 1)
                .join("")}
            </span>
          )}
          <div>
            <h3 className="font-display text-lg font-semibold leading-snug text-ink">{p.name}</h3>
            <p className="text-sm font-medium text-brand">{p.role}</p>
            {p.bio && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.bio}</p>}
            {p.linkedin && (
              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
              >
                LinkedIn
                <span aria-hidden>↗</span>
                <span className="sr-only">profile of {p.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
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
    <section id={id} className={tone === "mist" ? "border-y border-line bg-mist" : "bg-white"}>
      <Container className="py-20 sm:py-28">{children}</Container>
    </section>
  );
}
