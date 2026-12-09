import type { Metadata } from "next";
import { SubscribeForm } from "@/components/forms";
import { Section } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "News",
  description: "Company milestones and updates from RefloDx.",
};

// Add posts here as they are published. Newest first.
const posts: { date: string; tag: string; title: string; body: string; href?: string }[] = [
  {
    date: "October 22, 2026",
    tag: "Funding",
    title: "RefloDx closes $2 million seed round to advance noninvasive testing for chronic throat and voice symptoms",
    body: "The financing funds device and algorithm development and a multi-center clinical development and blinded validation study of SondeFlux™. Investors include Crocker Ventures, Wild Tree Ventures, Convoi Ventures, Nucleus Fund, Park City Angels, and TransAtlantic Angels.",
    href: "https://www.utahbusiness.com/press-releases/2026/10/22/reflodx-closes-2-million-seed-round-advance-noninvasive-testing-chronic-throat/",
  },
  {
    date: "May 30, 2023",
    tag: "Profile",
    title: "RefloDx creates noninvasive tool to detect gastroesophageal reflux",
    body: "The Utah Governor's Office of Economic Opportunity profiles founder Rudy Wilcox and the path from a University of Utah pitch competition to NSF Phase II funding.",
    href: "https://business.utah.gov/archive/reflodx-creates-noninvasive-tool-to-detect-gastroesophageal-reflux/",
  },
  {
    date: "February 15, 2023",
    tag: "Funding",
    title: "RefloDx receives $1 million from the National Science Foundation",
    body: "The NSF Phase II award supports continued development of a noninvasive method for detecting and quantifying bolus material in the upper esophagus. It follows two Phase I awards totaling $500,000.",
    href: "https://business.utah.gov/archive/utah-company-reflodx-receives-1-million-to-develop-non-invasive-diagnostic-device/",
  },
];

export default function News() {
  return (
    <>
      <PageHero
        eyebrow="News"
        title="News."
        lead="Funding, clinical progress, and coverage of the RefloDx team."
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <ul className="space-y-4">
            {posts.map((p) => (
              <li key={p.title} className="border-t border-ink pt-5 pr-6">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-signal">{p.tag}</span>
                  <span className="text-ink-mute">{p.date}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl leading-tight text-ink">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.body}</p>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 border-b border-ink py-0.5 text-sm font-medium text-ink hover:border-signal hover:text-signal"
                  >
                    Read more <span aria-hidden>↗</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
          <aside className="space-y-4 self-start lg:sticky lg:top-28">
            <div className="border-t border-ink pt-5">
              <SectionHeading title={<span className="text-2xl">Get updates by email</span>} />
              <p className="mb-5 mt-3 text-sm leading-relaxed text-ink-soft">
                We write only when there is real news.
              </p>
              <SubscribeForm />
            </div>
            <div className="border-t border-ink pt-5 pr-6">
              <h2 className="font-display text-xl text-ink">Media inquiries</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Write to{" "}
                <a href={`mailto:${site.email}`} className="border-b border-ink text-ink hover:border-signal hover:text-signal">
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
