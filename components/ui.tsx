import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  title,
  lead,
  tone = "light",
  align = "left",
}: {
  /** Kept so pages can label a section in code. Not rendered. */
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <h2
        className={`text-3xl font-semibold leading-[1.1] sm:text-[2.6rem] ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            tone === "dark" ? "text-white/70" : "text-ink-soft"
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors duration-200";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "onDark" | "ghostDark";
  className?: string;
}) {
  const styles = {
    primary:
      "bg-brand text-white hover:bg-brand-deep",
    secondary:
      "border border-line bg-white text-ink hover:border-brand hover:text-brand",
    onDark: "bg-white text-brand-deep hover:bg-lilac",
    ghostDark: "border border-white/25 text-white hover:bg-white/10",
  }[variant];
  return (
    <Link href={href} className={`${buttonBase} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8h10m0 0L9 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PageHero({
  title,
  lead,
  children,
}: {
  /** Kept so pages can name themselves in code. Not rendered. */
  eyebrow?: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-mist">
      <Container className="py-16 sm:py-24">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold leading-[1.05] text-ink sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            {lead}
          </p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}

export function CTASection({
  title = "Talk to us about SondeFlux.",
  lead = "We are speaking with investors, strategic partners, and clinicians interested in a noninvasive reflux test.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="bg-night">
      <Container className="py-20 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-[1.1] text-white sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">{lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="onDark">
              Contact RefloDx <Arrow />
            </ButtonLink>
            <ButtonLink href="/technology" variant="ghostDark">
              Read about the technology
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Check() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" className="mt-1 shrink-0">
      <circle cx="9" cy="9" r="9" fill="#efe9f8" />
      <path d="m5.5 9.2 2.3 2.3 4.7-5" stroke="#5d2685" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
