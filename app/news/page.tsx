import type { Metadata } from "next";
import { SubscribeForm } from "@/components/forms";
import { Section } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "News",
  description: "Company milestones and updates from RefloDx.",
};

// Add dated posts here as they are published. Newest first.
const posts: { date: string; tag: string; title: string; body: string }[] = [
  {
    date: "Milestone",
    tag: "Funding",
    title: "RefloDx receives NSF SBIR Phase II award",
    body: "The National Science Foundation award supports continued development of SondeFlux™.",
  },
  {
    date: "Milestone",
    tag: "Funding",
    title: "State of Utah awards TAP grant",
    body: "Utah's Technology Acceleration Program backs RefloDx's work on non-invasive reflux detection.",
  },
  {
    date: "Milestone",
    tag: "Intellectual property",
    title: "SondeFlux™ patents granted in the US, Europe, and Brazil",
    body: "US 10,617,387 B2, EP 3,506,816 B1, and BR 112019003315-7 cover the method and device.",
  },
];

export default function News() {
  return (
    <>
      <PageHero
        eyebrow="News"
        title="Milestones and updates."
        lead="Progress from the RefloDx team on funding, intellectual property, and development."
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <ul className="space-y-4">
            {posts.map((p) => (
              <li key={p.title} className="reveal rounded-3xl border border-line bg-white p-8">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider">
                  <span className="rounded-full bg-lilac px-3 py-1 text-brand">{p.tag}</span>
                  <span className="text-ink-mute">{p.date}</span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold leading-tight text-ink">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>
          <aside className="space-y-4 self-start lg:sticky lg:top-28">
            <div className="reveal rounded-3xl border border-line bg-mist p-8">
              <SectionHeading title={<span className="text-2xl">Get updates by email</span>} />
              <p className="mb-5 mt-3 text-sm leading-relaxed text-ink-soft">
                We write only when there is real news.
              </p>
              <SubscribeForm />
            </div>
            <div className="reveal rounded-3xl border border-line bg-white p-8">
              <h2 className="font-display text-lg font-semibold text-ink">Media inquiries</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Write to{" "}
                <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
