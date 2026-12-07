/**
 * services.ts
 * ---------------------------------------------------------------------------
 * Service offerings, split by availability.
 *
 * `availability` is the honest signal in this section:
 *   "available"  — can be engaged now, backed by established practice
 *   "developing" — capability being built; exploratory conversations only
 * The UI renders two clearly separated groups so a visitor is never left
 * guessing whether something is on offer.
 * ---------------------------------------------------------------------------
 */

export type ServiceAvailability = "available" | "developing";

export type Service = {
  id: string;
  title: string;
  availability: ServiceAvailability;
  summary: string;
  outcomes: string[];
  deliverables: string[];
  idealFor: string;
  icon: "brain" | "chart" | "search" | "briefcase" | "home" | "building";
};

export const serviceAvailabilityMeta: Record<
  ServiceAvailability,
  { label: string; description: string }
> = {
  available: {
    label: "Available now",
    description: "Established practice — engage directly",
  },
  developing: {
    label: "Developing capability",
    description: "Exploratory conversations and collaboration only",
  },
};

export const services: Service[] = [
  {
    id: "legal-research",
    title: "Legal Research & Consultancy",
    availability: "available",
    summary:
      "Structured legal research and written analysis for individuals, businesses and professional teams.",
    outcomes: [
      "Issue-framed legal opinions with cited authority",
      "Regulatory and compliance briefings",
      "Research memos prepared for decision-makers",
    ],
    deliverables: ["Research memo", "Opinion letter", "Authority table"],
    idealFor: "Businesses, counsel teams, and clients needing clear written analysis",
    icon: "search",
  },
  {
    id: "property-law",
    title: "Property Law Consultancy",
    availability: "available",
    summary:
      "Advisory support on land, title and conveyancing matters within Nigerian property law.",
    outcomes: [
      "Title review and due-diligence support",
      "Lease, tenancy and conveyancing documentation",
      "Risk notes on property transactions",
    ],
    deliverables: ["Title review note", "Draft agreement", "Transaction checklist"],
    idealFor: "Property owners, buyers, landlords and small developers",
    icon: "home",
  },
  {
    id: "corporate-law",
    title: "Corporate Law Consultancy",
    availability: "available",
    summary:
      "Company documentation, governance paperwork and commercial advisory for growing businesses.",
    outcomes: [
      "Company formation and governance documents",
      "Commercial agreements and board paperwork",
      "Compliance correspondence and policy drafting",
    ],
    deliverables: ["Draft contracts", "Governance pack", "Compliance memo"],
    idealFor: "Founders, SMEs and companies formalising operations",
    icon: "building",
  },
  {
    id: "ai-solutions",
    title: "AI Solutions & Automation",
    availability: "developing",
    summary:
      "Design and prototyping of AI-assisted workflows, with a focus on document-heavy professional work.",
    outcomes: [
      "Workflow mapping to identify where automation actually helps",
      "Prompt and tooling design with evaluation criteria",
      "Guardrails, human review gates and disclosure policy",
    ],
    deliverables: ["Workflow map", "Prototype", "Evaluation notes"],
    idealFor: "Legal, research and operations teams exploring AI carefully",
    icon: "brain",
  },
  {
    id: "data-insights",
    title: "Data Analysis & Insights",
    availability: "developing",
    summary:
      "Turning messy operational or research data into clean, defensible summaries and visuals.",
    outcomes: [
      "Data cleaning and validation with documented assumptions",
      "Descriptive analysis and visual reporting",
      "Small analytics deliverables built to be re-run",
    ],
    deliverables: ["Cleaned dataset", "Analysis notebook", "Summary report"],
    idealFor: "Small teams and researchers with data but no analyst",
    icon: "chart",
  },
  {
    id: "ai-research",
    title: "AI Research & Applications",
    availability: "developing",
    summary:
      "Exploratory research on how intelligent systems apply to law, policy and professional practice.",
    outcomes: [
      "Landscape reviews of AI tools in a given domain",
      "Feasibility notes and risk framing",
      "Joint research or writing collaborations",
    ],
    deliverables: ["Landscape review", "Feasibility note", "Co-authored article"],
    idealFor: "Researchers, legal tech teams and policy-minded organisations",
    icon: "brain",
  },
];

export const serviceProcess = [
  {
    step: "01",
    title: "Scope",
    body: "A short conversation to understand the question, the constraints and what a good outcome looks like.",
  },
  {
    step: "02",
    title: "Proposal",
    body: "A written scope: deliverables, assumptions, timeline and what is explicitly out of range.",
  },
  {
    step: "03",
    title: "Work",
    body: "Regular checkpoints, working documents shared as they develop — no surprises at the end.",
  },
  {
    step: "04",
    title: "Handover",
    body: "Deliverables, sources and a plain-language summary you can act on or pass on.",
  },
];
