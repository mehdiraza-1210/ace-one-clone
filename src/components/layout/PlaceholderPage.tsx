import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge, Button, Container, Section } from "@/components/ui";

export interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

/**
 * Consistent scaffold for inner pages pending full Phase 5 implementation.
 */
export function PlaceholderPage({ eyebrow, title, description, children }: PlaceholderPageProps) {
  return (
    <>
      <Section surface="dark" spacing="compact" grain>
        <Container>
          <div className="max-w-3xl">
            <Badge variant="glass" dot>
              {eyebrow}
            </Badge>
            <h1 className="mt-4 font-display text-[length:var(--text-display-md)] leading-[var(--text-display-md--line-height)] font-extrabold tracking-[var(--text-display-md--letter-spacing)] text-white">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-on-dark-muted sm:text-lg">
              {description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/get-proposal" rightIcon={<ArrowRight className="size-4" />}>
                Get a Free Proposal
              </Button>
              <Button
                href="/"
                variant="secondary"
                surface="dark"
                leftIcon={<ArrowLeft className="size-4" />}
              >
                Back to Home
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {children ? (
        <Section surface="default" spacing="default">
          <Container>{children}</Container>
        </Section>
      ) : null}
    </>
  );
}
