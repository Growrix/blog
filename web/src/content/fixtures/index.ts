export type EvidenceBasis =
  | "hands_on"
  | "research_based"
  | "vendor_provided"
  | "needs_update";

export type SeoFields = {
  title: string;
  description: string;
  canonical?: string;
};

export type ReviewFixture = {
  slug: string;
  title: string;
  toolName: string;
  summary: string;
  verdict: string;
  score: number;
  evidenceBasis: EvidenceBasis;
  lastReviewedAt: string;
  audienceFor: string[];
  audienceNotFor: string[];
  pros: string[];
  cons: string[];
  pricingSummary: string;
  limitations: string[];
  alternatives: { name: string; slug: string }[];
  affiliateEligible: boolean;
  disclosureRequired: boolean;
  affiliateLinkKey?: string;
  seo: SeoFields;
};

export type BestListFixture = {
  slug: string;
  title: string;
  intro: string;
  criteria: string[];
  picks: {
    rank: number;
    toolName: string;
    reviewSlug: string;
    blurb: string;
    evidenceBasis: EvidenceBasis;
    affiliateLinkKey?: string;
  }[];
  lastReviewedAt: string;
  disclosureRequired: boolean;
  seo: SeoFields;
};

export type ComparisonFixture = {
  slug: string;
  title: string;
  intro: string;
  tools: string[];
  rows: { attribute: string; values: string[] }[];
  narrative: string;
  winnerByPersona: { persona: string; pick: string; reason: string }[];
  evidenceBasis: EvidenceBasis;
  lastReviewedAt: string;
  disclosureRequired: boolean;
  affiliateLinkKeys?: string[];
  seo: SeoFields;
};

export const fixtures = {
  home: {
    brand: "AI Content and Affiliate Platform",
    headline: "Trusted AI software decisions — evidence before the CTA.",
    subhead:
      "Independent reviews, comparisons, and best lists for founders, creators, and operators who refuse thin affiliate content.",
    featuredCategories: [
      {
        slug: "ai-writing",
        title: "AI Writing & Content",
        blurb: "Draft faster without surrendering editorial judgment.",
      },
      {
        slug: "ai-seo",
        title: "AI SEO Tools",
        blurb: "Research and optimization tools ranked on decision value.",
      },
      {
        slug: "automation",
        title: "No-code Automation",
        blurb: "Workflow tools that survive real ops constraints.",
      },
    ],
    latestReviews: ["notion-ai", "jasper-ai"],
    methodologyTeaser:
      "Every buyer-intent page states evidence basis, who it is for, who it is not for, and when it was last reviewed.",
    seo: {
      title: "AI Content and Affiliate Platform — Trusted AI Software Decisions",
      description:
        "Evidence-led reviews, comparisons, and best lists for AI software. Affiliate disclosures always adjacent to monetized CTAs.",
    },
  },
  categories: [
    {
      slug: "ai-writing",
      title: "AI Writing & Content Tools",
      intro:
        "Shortlist AI writing tools by workflow fit, evidence quality, and total cost — not commission.",
      ranked: ["notion-ai", "jasper-ai"],
      comparisons: ["jasper-vs-notion-ai"],
      tutorials: ["ai-content-workflow-checklist"],
      seo: {
        title: "Best AI Writing Tools — Category Hub",
        description:
          "Category hub for AI writing tools with ranked shortlists, comparisons, and tutorials.",
      },
    },
    {
      slug: "ai-seo",
      title: "AI SEO Tools",
      intro:
        "Tools that help research and optimize content — evaluated for unique decision value.",
      ranked: ["notion-ai"],
      comparisons: [],
      tutorials: [],
      seo: {
        title: "AI SEO Tools — Category Hub",
        description: "Hub for AI SEO and content optimization software.",
      },
    },
    {
      slug: "automation",
      title: "No-code Automation",
      intro: "Automation platforms for SMB operators and agencies.",
      ranked: [],
      comparisons: [],
      tutorials: ["ai-content-workflow-checklist"],
      seo: {
        title: "No-code Automation Tools — Category Hub",
        description: "Hub for no-code automation software decisions.",
      },
    },
  ],
  reviews: [
    {
      slug: "notion-ai",
      title: "Notion AI Review",
      toolName: "Notion AI",
      summary:
        "A workspace-native AI assistant that helps teams draft and summarize inside existing docs.",
      verdict:
        "Strong fit for teams already living in Notion who want light AI assistance without another tool sprawl.",
      score: 8.4,
      evidenceBasis: "hands_on" as const,
      lastReviewedAt: "2026-07-15",
      audienceFor: [
        "Teams already standardized on Notion",
        "Editors who want inline drafting help",
      ],
      audienceNotFor: [
        "Users needing best-in-class long-form generation",
        "Teams that refuse workspace lock-in",
      ],
      pros: [
        "Lives where work already happens",
        "Useful for summaries and first drafts",
        "Transparent workspace permissions model",
      ],
      cons: [
        "Output quality varies by prompt skill",
        "Less specialized than dedicated writing suites",
      ],
      pricingSummary: "Bundled with Notion AI add-on; confirm current seat pricing.",
      limitations: [
        "Not a full SEO research suite",
        "Hands-on notes cover core drafting workflows only",
      ],
      alternatives: [
        { name: "Jasper", slug: "jasper-ai" },
      ],
      affiliateEligible: true,
      disclosureRequired: true,
      affiliateLinkKey: "notion-ai-demo",
      seo: {
        title: "Notion AI Review (2026) — Verdict, Pricing, Alternatives",
        description:
          "Hands-on Notion AI review with evidence basis, pros/cons, pricing summary, and alternatives.",
      },
    },
    {
      slug: "jasper-ai",
      title: "Jasper AI Review",
      toolName: "Jasper",
      summary:
        "A marketing-oriented AI writing platform with templates and brand voice controls.",
      verdict:
        "Best for marketing teams that need templated campaigns and brand voice consistency at scale.",
      score: 8.1,
      evidenceBasis: "research_based" as const,
      lastReviewedAt: "2026-07-10",
      audienceFor: ["Content marketing teams", "Agencies producing campaign copy"],
      audienceNotFor: [
        "Solo founders who only need light drafting",
        "Teams seeking deep technical documentation tools",
      ],
      pros: ["Brand voice features", "Campaign templates", "Mature marketing positioning"],
      cons: ["Cost rises with seats", "Can feel heavy for simple notes"],
      pricingSummary: "Tiered SaaS pricing; verify Creator/Pro limits before buying.",
      limitations: ["Research-based review — schedule hands-on refresh"],
      alternatives: [{ name: "Notion AI", slug: "notion-ai" }],
      affiliateEligible: true,
      disclosureRequired: true,
      affiliateLinkKey: "jasper-demo",
      seo: {
        title: "Jasper AI Review (2026) — Who It’s For",
        description:
          "Research-based Jasper review covering fit, limitations, pricing summary, and alternatives.",
      },
    },
  ] satisfies ReviewFixture[],
  bestLists: [
    {
      slug: "best-ai-writing-tools",
      title: "Best AI Writing Tools (2026)",
      intro:
        "Ranked for decision value: evidence quality, workflow fit, pricing clarity, and honest limitations — not commission.",
      criteria: [
        "Evidence quality and freshness",
        "Workflow fit for founders and marketers",
        "Pricing transparency",
        "Clear not-for guidance",
      ],
      picks: [
        {
          rank: 1,
          toolName: "Notion AI",
          reviewSlug: "notion-ai",
          blurb: "Best when your team already works in Notion.",
          evidenceBasis: "hands_on" as const,
          affiliateLinkKey: "notion-ai-demo",
        },
        {
          rank: 2,
          toolName: "Jasper",
          reviewSlug: "jasper-ai",
          blurb: "Best for campaign-oriented marketing teams.",
          evidenceBasis: "research_based" as const,
          affiliateLinkKey: "jasper-demo",
        },
      ],
      lastReviewedAt: "2026-07-20",
      disclosureRequired: true,
      seo: {
        title: "Best AI Writing Tools (2026)",
        description:
          "Evidence-led ranking of AI writing tools with criteria, fit notes, and disclosures.",
      },
    },
  ] satisfies BestListFixture[],
  comparisons: [
    {
      slug: "jasper-vs-notion-ai",
      title: "Jasper vs Notion AI",
      intro: "Choose by workflow home base and marketing depth — not hype.",
      tools: ["Jasper", "Notion AI"],
      rows: [
        { attribute: "Best for", values: ["Marketing campaigns", "Workspace drafting"] },
        { attribute: "Evidence basis", values: ["Research-based", "Hands-on"] },
        { attribute: "Learning curve", values: ["Moderate", "Low if already on Notion"] },
        { attribute: "SEO research", values: ["Limited native", "Limited native"] },
      ],
      narrative:
        "Pick Jasper when campaign templates and brand voice are the job. Pick Notion AI when drafting should stay inside an existing knowledge base.",
      winnerByPersona: [
        {
          persona: "Content marketer",
          pick: "Jasper",
          reason: "Templates and brand voice reduce campaign friction.",
        },
        {
          persona: "Ops-heavy Notion team",
          pick: "Notion AI",
          reason: "Fewer tools, faster inline drafts where work already lives.",
        },
      ],
      evidenceBasis: "research_based" as const,
      lastReviewedAt: "2026-07-18",
      disclosureRequired: true,
      affiliateLinkKeys: ["jasper-demo", "notion-ai-demo"],
      seo: {
        title: "Jasper vs Notion AI — Comparison",
        description:
          "Side-by-side comparison matrix with persona winners and disclosure-adjacent CTAs.",
      },
    },
  ] satisfies ComparisonFixture[],
  alternatives: [
    {
      slug: "jasper-alternatives",
      title: "Jasper Alternatives",
      intro: "If Jasper is not the right fit, consider these paths.",
      sourceTool: "Jasper",
      options: [
        {
          name: "Notion AI",
          slug: "notion-ai",
          when: "You want drafting inside an existing Notion workspace.",
        },
      ],
      seo: {
        title: "Jasper Alternatives",
        description: "If-not-X-then-Y alternatives to Jasper with fit notes.",
      },
    },
  ],
  tutorials: [
    {
      slug: "ai-content-workflow-checklist",
      title: "AI Content Workflow Checklist",
      intro: "A practical checklist to evaluate AI writing tools before you subscribe.",
      steps: [
        "Define the buyer job and not-for criteria",
        "Run the same three prompts across shortlisted tools",
        "Score evidence, pricing clarity, and export/workflow fit",
        "Only then click a monetized CTA",
      ],
      toolsUsed: ["Notion AI", "Jasper"],
      seo: {
        title: "AI Content Workflow Checklist",
        description:
          "Tutorial checklist for evaluating AI content tools with trust-first steps.",
      },
    },
  ],
  newsletter: {
    title: "Get the AI Tool Stack Checklist",
    leadMagnet: "AI Tool Stack Checklist",
    body: "A practical checklist for choosing AI software without thin-affiliate noise. Unsubscribe anytime.",
    seo: {
      title: "Newsletter — AI Tool Stack Checklist",
      description:
        "Subscribe for the AI Tool Stack Checklist lead magnet. No dark patterns.",
    },
  },
};
