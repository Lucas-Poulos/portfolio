import type { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  border = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  /** Draw a hairline top border, echoing a page break in an engineering notebook. */
  border?: boolean;
}) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-28 ${border ? "border-t border-border" : ""} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
