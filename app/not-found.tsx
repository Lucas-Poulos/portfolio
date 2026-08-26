import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Error 404</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base text-muted">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Button href="/" className="mt-8">
        Back to home
      </Button>
      <Link href="/projects" className="link-underline mt-4 text-sm text-muted">
        Or view all projects
      </Link>
    </Container>
  );
}
