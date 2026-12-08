import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { Section } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with RefloDx about investment, partnership, or clinical collaboration.",
};

const mapQuery = encodeURIComponent(
  `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}`,
);

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        lead="Whether you invest in medical technology, build diagnostics, or treat patients with reflux, we would like to hear from you."
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[2rem] border border-line bg-mist p-7 sm:p-10">
            <h2 className="mb-7 text-2xl font-semibold text-ink">Send a message</h2>
            <ContactForm />
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-line bg-white p-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">Email</h2>
              <a href={`mailto:${site.email}`} className="mt-3 block font-display text-2xl font-semibold text-brand hover:underline">
                {site.email}
              </a>
            </div>
            <div className="rounded-3xl border border-line bg-white p-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">Our address</h2>
              <address className="mt-3 font-display text-xl font-semibold not-italic leading-snug text-ink">
                {site.legalName}
                <br />
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                Open in Google Maps <span aria-hidden>↗</span>
              </a>
            </div>
            <div className="rounded-3xl border border-line bg-night p-8 text-white">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">Patients and families</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                SondeFlux™ is not yet available. We cannot offer medical
                advice. Please speak with your physician about any health
                concerns.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
