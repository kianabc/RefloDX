import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="font-display text-sm font-semibold text-signal">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">No signal on this page.</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">The page you are looking for has moved or never existed.</p>
      <div className="mt-8 flex justify-center">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </Container>
  );
}
