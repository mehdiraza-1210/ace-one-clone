// PLACEHOLDER - replace demo prompts, transcripts, and metrics before launch.

export type AiFeatureIconKey = "headphones" | "user-check" | "file-text" | "workflow";

export interface AiFeatureBullet {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: AiFeatureIconKey;
}

export interface AiChatScenario {
  readonly id: string;
  readonly chipLabel: string;
  readonly userMessage: string;
  readonly agentReply: string;
  readonly statusChips: readonly string[];
}

export const AI_DEMO_DATA = {
  eyebrow: "AUTONOMOUS AI OPERATIONS",
  heading: "AI agents that work while your team sleeps",
  subtext:
    "{{BRAND_NAME}} deploys tailored AI operators wired directly into your CRM, helpdesk, and billing stack—handling triage, enrichment, and routine execution around the clock.",
  floatingBadge: {
    value: "62%",
    label: "fewer manual tasks",
  },
  features: [
    {
      id: "support",
      title: "Support agents",
      description:
        "Resolve tier-1 tickets accurately from your live docs, order status, and refund rules.",
      icon: "headphones",
    },
    {
      id: "qualification",
      title: "Lead qualification",
      description:
        "Enrich inbound prospects, score purchase intent, and book qualified discovery calls automatically.",
      icon: "user-check",
    },
    {
      id: "documents",
      title: "Document processing",
      description:
        "Extract, validate, and sync PDFs, invoices, and compliance forms straight into your ERP.",
      icon: "file-text",
    },
    {
      id: "workflows",
      title: "Workflow automation",
      description:
        "Orchestrate multi-step handoffs across Slack, HubSpot, Zendesk, and internal databases 24/7.",
      icon: "workflow",
    },
  ] satisfies readonly AiFeatureBullet[],
  cta: {
    label: "Book an AI Automation Demo",
    href: "#get-proposal",
  },
  chatDemo: {
    agentName: "{{BRAND_NAME}} Ops Agent",
    liveLabel: "Live demo",
    inputPlaceholder: "Demo preview — select a suggestion chip above",
    scenarios: [
      {
        id: "support-triage",
        chipLabel: "Refund & ticket triage",
        userMessage:
          "Customer #8492 asked why their annual invoice shows double billing on Seat Pack B.",
        agentReply:
          "Checked billing ledger & ticket history. A prorated upgrade overlap triggered two charges—issued a credit note for $420, emailed receipt, and synced ticket priority.",
        statusChips: ["Zendesk updated", "Stripe credit issued", "Customer notified"],
      },
      {
        id: "lead-qual",
        chipLabel: "Inbound lead routing",
        userMessage:
          "New enterprise form submission from Horizon Logistics requesting 45 seats + SSO.",
        agentReply:
          "Enriched domain (420 employees, Series C), scored ICP fit at 94/100, created deal in Enterprise West pipeline, and sent AE calendar slots within 18 seconds.",
        statusChips: ["HubSpot enriched", "Lead score: 94", "Calendar link sent"],
      },
      {
        id: "doc-ops",
        chipLabel: "Invoice OCR & ERP sync",
        userMessage:
          "Process 14 vendor PDFs uploaded to the morning finance inbox and flag mismatches.",
        agentReply:
          "Extracted line items from all 14 PDFs at 99.4% confidence. Synced 13 matched POs to NetSuite and routed Vendor #07 ($1,180 freight delta) for 1-click approval.",
        statusChips: ["14 PDFs parsed", "ERP synced", "1 exception flagged"],
      },
      {
        id: "exec-digest",
        chipLabel: "Overnight ops digest",
        userMessage: "Summarize overnight support volume, pipeline adds, and system uptime.",
        agentReply:
          "Resolved 118 support threads autonomously (41s median response), qualified 9 demo requests (+$68k est. pipeline), and kept all worker queues at 99.98% uptime.",
        statusChips: ["118 tickets closed", "Pipeline +$68k", "Slack digest posted"],
      },
    ] satisfies readonly AiChatScenario[],
  },
} as const;
