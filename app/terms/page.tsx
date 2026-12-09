import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use" };

export default function Terms() {
  return (
    <Container className="max-w-3xl py-20 sm:py-28">
      <p className="rounded-xl bg-[#fff1ec] px-4 py-3 text-sm text-[#a3300f]">
        Draft for legal review. Replace with counsel-approved text before launch.
      </p>
      <h1 className="mt-8 text-4xl font-semibold text-ink sm:text-5xl">Terms of use</h1>
      <div className="mt-8 space-y-6 leading-relaxed text-ink-soft [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink">
        <h2>Investigational device</h2>
        <p>{site.disclaimer}</p>
        <h2>No medical advice</h2>
        <p>
          This website is provided for general information to investors,
          partners, and healthcare professionals. It is not medical advice and
          is not a substitute for the judgment of a qualified clinician.
        </p>
        <h2>Forward-looking statements</h2>
        <p>
          Descriptions of SondeFlux™ reflect design goals and intended use
          under development. They are not claims of safety or effectiveness
          and may change.
        </p>
        <h2>Intellectual property</h2>
        <p>
          RefloDx, SondeFlux, and associated logos are trademarks of{" "}
          {site.legalName} Site content may not be reproduced without
          permission.
        </p>
      </div>
    </Container>
  );
}
