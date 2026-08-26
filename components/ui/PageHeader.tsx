import type { ReactNode } from "react";
import { Container } from "./Container";
import { FadeIn } from "./FadeIn";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border py-16 sm:py-20">
      <Container>
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg text-muted">{description}</p>
          )}
          {children}
        </FadeIn>
      </Container>
    </div>
  );
}
