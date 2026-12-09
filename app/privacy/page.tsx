import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <Container className="max-w-3xl py-20 sm:py-28">
      <p className="bg-[#fff1ec] px-4 py-3 text-sm text-[#a3300f]">
        Draft for legal review. Replace with counsel-approved text before launch.
      </p>
      <h1 className="mt-8 text-4xl font-semibold text-ink sm:text-5xl">Privacy</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-ink-soft [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink">
        <p>
          {site.legalName} respects your privacy. This page explains what we
          collect through this website and how we use it.
        </p>
        <h2>What we collect</h2>
        <p>
          When you submit a form we receive the details you enter, such as
          your name, email address, organization, and message. Please do not
          send patient information or personal health details.
        </p>
        <h2>How we use it</h2>
        <p>
          We use this information to reply to your inquiry and, if you asked
          for them, to send company updates. We do not sell personal
          information.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask us to update or delete your information, or to stop
          sending updates, by writing to{" "}
          <a className="border-b border-ink text-ink hover:border-signal hover:text-signal" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
