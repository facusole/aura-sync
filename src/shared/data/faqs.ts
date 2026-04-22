export interface FaqItem {
  question: string;
  answer: string;
  open?: boolean;
}

export const homeFaqs: FaqItem[] = [
  {
    question: "How does AI sentiment analysis improve agency retention?",
    answer: `AuraSync continuously scores every client touchpoint across Slack, email, and Zoom. When aggregate sentiment for an account slips below threshold, account leads receive a <span class="text-white">Predictive Churn Alert</span> before the client escalates. Agencies using AuraSync reduce logo churn by an average of <span class="text-mint-2">34%</span> in the first two quarters.`,
    open: true,
  },
  {
    question: "What data sources does AuraSync connect to?",
    answer: `Native integrations for <span class="text-white">Slack, Gmail, Outlook, Zoom, Google Meet, HubSpot, Asana,</span> and <span class="text-white">Linear</span>. Anything else plugs in through a two-line webhook. Read-only by default; writeback is opt-in per workspace.`,
  },
  {
    question: "Is AuraSync secure and SOC 2 compliant?",
    answer: `Yes &mdash; <span class="text-white">SOC 2 Type II, GDPR,</span> and <span class="text-white">CCPA</span> compliant. Customer data is encrypted at rest with AES-256 and in transit with TLS 1.3. Enterprise plans can self-host the inference layer inside their own VPC.`,
  },
  {
    question: "How long does implementation take?",
    answer: `Most agencies are live in under <span class="text-white">20 minutes</span>. Connect your workspace, select which client accounts to score, and your first dashboard populates within an hour. No data warehouse, no BI consultant, no rebuilding reports.`,
  },
  {
    question: "Can AuraSync generate client-ready reports?",
    answer: `Every Monday morning, <span class="text-white">White-label Executive Summaries</span> render with your logo, your voice, and your section weighting. Export as PDF, email directly, or ship to Notion with a single webhook.`,
  },
  {
    question: "How accurate is the sentiment model?",
    answer: `Our classifier is fine-tuned on <span class="text-white">14M agency-client communications</span> and scores <span class="text-aura-2">F1 0.91</span> on held-out data &mdash; meaningfully above general-purpose LLM baselines for professional service contexts.`,
  },
];

/** Strip HTML tags from a string for use in structured data / plain-text contexts. */
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&mdash;/g, "—").replace(/&rsquo;/g, "'");
}

/** Generate a JSON-LD FAQPage schema object from FAQ items. */
export function faqsToJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripHtml(item.answer),
      },
    })),
  };
}
