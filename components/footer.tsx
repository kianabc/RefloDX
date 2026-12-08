import Image from "next/image";
import Link from "next/link";
import { nav, patents, site } from "@/lib/site";
import { Container } from "./ui";

export function NoticeBar() {
  return (
    <div className="bg-night text-white/80">
      <Container className="py-2 text-center text-[0.72rem] leading-snug tracking-wide">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-amber align-middle" />
        Investigational device. Not available for commercial sale and not
        cleared by the FDA.
      </Container>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/brand/logo-horizontal.png"
              alt="RefloDx"
              width={1000}
              height={341}
              className="h-10 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-soft">
              {site.tagline}. Developing non-invasive diagnostics for reflux
              since 2015.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ink-soft hover:text-brand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Contact
            </h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-ink-soft">
              <p>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postal}
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="font-medium text-brand hover:underline">
                  {site.email}
                </a>
              </p>
              <p>
                <Link href="/contact" className="hover:text-brand">
                  Send us a message
                </Link>
              </p>
            </address>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Patents
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {patents.map((p) => (
                <li key={p.id} className="tabular-nums">
                  {p.id}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-line bg-white p-5 text-xs leading-relaxed text-ink-soft">
          <strong className="font-semibold text-ink">Important information. </strong>
          {site.disclaimer} Statements on this site describe design goals and
          intended use under development. They are not claims of safety or
          effectiveness. This site is intended for investors, partners, and
          healthcare professionals and does not provide medical advice.
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.legalName} {site.address.city}, {site.address.region}{" "}
            {site.address.postal}
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-brand">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-brand">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
