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
    <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  numbered = true,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  numbered?: boolean;
}) {
  return (
    <p
      className={`font-mono text-[0.7rem] uppercase tracking-[0.14em] ${numbered ? "eyebrow-num" : ""} ${
        tone === "dark" ? "text-paper/60" : "text-ink-mute"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-4 text-[2rem] leading-[1.1] sm:text-[2.75rem] ${
          tone === "dark" ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-5 text-[1.05rem] leading-relaxed ${
            tone === "dark" ? "text-paper/70" : "text-ink-soft"
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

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
      "inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-brand",
    secondary:
      "inline-flex items-center gap-2 border-b border-ink py-1 text-sm font-medium text-ink transition-colors hover:border-signal hover:text-signal",
    onDark:
      "inline-flex items-center gap-2.5 bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-white",
    ghostDark:
      "inline-flex items-center gap-2 border-b border-paper/50 py-1 text-sm font-medium text-paper transition-colors hover:border-paper",
  }[variant];
  return (
    <Link href={href} className={`${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M2 8h12m0 0L9.5 3.5M14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-ink">
      <Container className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_3fr]">
        <Eyebrow numbered={false}>{eyebrow}</Eyebrow>
        <div className="max-w-3xl">
          <h1 className="text-[2.6rem] leading-[1.04] text-ink sm:text-[4.25rem]">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{lead}</p>
          {children && <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">{children}</div>}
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
    <section className="bg-ink">
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-[2fr_1fr] lg:items-end">
        <div className="max-w-2xl">
          <h2 className="text-[2.25rem] leading-[1.08] text-paper sm:text-[3.25rem]">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-paper/70">{lead}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 lg:justify-end">
          <ButtonLink href="/contact" variant="onDark">
            Contact RefloDx <Arrow />
          </ButtonLink>
          <ButtonLink href="/technology" variant="ghostDark">
            Read about the technology
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export function Check() {
  return <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-signal" />;
}
