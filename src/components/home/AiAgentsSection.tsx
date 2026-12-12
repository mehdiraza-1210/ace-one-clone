import {
  ArrowRight,
  FileText,
  Headphones,
  UserCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Badge, Button, Container, Section } from "@/components/ui";
import { AI_DEMO_DATA, type AiFeatureIconKey } from "@/data/ai-demo";
import { AiAgentsChatDemo } from "./AiAgentsChatDemo";
import { ScrollReveal } from "./ScrollReveal";

const FEATURE_ICONS: Record<AiFeatureIconKey, LucideIcon> = {
  headphones: Headphones,
  "user-check": UserCheck,
  "file-text": FileText,
  workflow: Workflow,
};

/**
 * Section 11: AI automation split with 4 capability bullets and animated front-end live demo.
 */
export function AiAgentsSection() {
  return (
    <Section surface="dark" spacing="default" grain id="ai-agents">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="lg:col-span-6">
            <Badge variant="glass" dot uppercase>
              {AI_DEMO_DATA.eyebrow}
            </Badge>

            <h2 className="mt-4 font-display text-[length:var(--text-display-lg)] leading-[var(--text-display-lg--line-height)] font-extrabold tracking-[var(--text-display-lg--letter-spacing)] text-white">
              {AI_DEMO_DATA.heading}
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg">
              {AI_DEMO_DATA.subtext}
            </p>

            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {AI_DEMO_DATA.features.map((feature) => {
                const Icon = FEATURE_ICONS[feature.icon];
                return (
                  <li
                    key={feature.id}
                    className="rounded-lg border border-white/15 bg-white/[0.05] p-4 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-magenta-light">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      <h3 className="font-display text-sm font-bold text-white">{feature.title}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-white/75">
                      {feature.description}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <Button
                href={AI_DEMO_DATA.cta.href}
                size="lg"
                rightIcon={<ArrowRight className="size-4" />}
              >
                {AI_DEMO_DATA.cta.label}
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="lg:col-span-6">
            <AiAgentsChatDemo />
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
