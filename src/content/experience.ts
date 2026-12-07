/**
 * experience.ts
 * ---------------------------------------------------------------------------
 * Professional experience, ordered most recent first.
 *
 * HOW TO UPDATE
 * -------------
 * Add or edit entries below. Only verified facts should appear here:
 * this file is deliberately free of invented titles, dates and achievements.
 * Where a detail is not yet confirmed it is marked `needsInput: true` and the
 * UI renders an explicit "details to be confirmed" chip instead of guessing.
 * ---------------------------------------------------------------------------
 */

export type ExperienceStatus = "current" | "past";

export type Experience = {
  company: string;
  /** Optional fuller legal name, e.g. "Sagitarian Law Firm (Port Harcourt)". */
  companyNote?: string;
  role: string;
  period: string;
  location?: string;
  employmentType: string;
  status: ExperienceStatus;
  summary: string;
  responsibilities: string[];
  /** Verified outcomes only. Leave empty rather than inventing metrics. */
  achievements?: string[];
  /** Legal / technical domains touched in the role. */
  focus: string[];
  /** Set true to render a "details being confirmed" chip. */
  needsInput?: boolean;
};

export const experiences: Experience[] = [
  {
    company: "Learn2Earn / Talent Nation",
    role: "Learning & Development Track",
    period: "2024 — Present",
    employmentType: "Current engagement",
    status: "current",
    location: "Remote",
    summary:
      "Structured, cohort-based professional development in technology and digital skills, run alongside legal practice and independent technical study.",
    responsibilities: [
      "Progressing through a structured programme covering digital skills, technology foundations and professional development.",
      "Participating in cohort-based learning, peer collaboration and project work.",
      "Applying new technical capability to legal and data-oriented problems as it is acquired.",
    ],
    focus: ["Technology foundations", "Professional development", "Project work"],
    needsInput: true,
  },
  {
    company: "African Bar Association",
    role: "Legal Professional Member / Contributor",
    period: "2020 — Present",
    employmentType: "Professional body involvement",
    status: "current",
    location: "Africa (pan-continental)",
    summary:
      "Participation in a pan-African professional legal network, engaging with developments in cross-border practice, legal reform and the modernisation of legal services.",
    responsibilities: [
      "Engaging with continental legal practice conversations and professional development sessions.",
      "Following developments in legal reform, commercial practice and legal technology across African jurisdictions.",
    ],
    focus: ["Legal practice", "Professional development", "Legal reform"],
    needsInput: true,
  },
  {
    company: "Sagitarian Law Firm",
    role: "Legal Practitioner",
    period: "2019 — Present",
    employmentType: "Legal practice",
    status: "current",
    location: "Port Harcourt, Nigeria",
    summary:
      "Legal practice grounded in corporate and property matters — drafting, advisory work, due diligence and client counsel.",
    responsibilities: [
      "Property law: title review, conveyancing support, lease and land documentation.",
      "Corporate law: company documentation, agreements, compliance correspondence and advisory work.",
      "Legal research and drafting of formal opinions, agreements and client correspondence.",
      "Client-facing advisory work and matter management.",
    ],
    focus: ["Property Law", "Corporate Law", "Legal Drafting", "Client Advisory"],
    needsInput: true,
  },
];

export const experienceDisclaimer =
  "Titles, dates and responsibilities are shown provisionally. Employment details are being verified with each organisation and will be updated — no achievements are claimed that have not been confirmed.";

/** Education, training and call to bar. */
export type EducationItem = {
  institution: string;
  qualification: string;
  period: string;
  location: string;
  detail: string;
  highlights?: string[];
  icon: "cap" | "scales" | "award";
};

export const education: EducationItem[] = [
  {
    institution: "Nigerian Law School, Enugu Campus",
    qualification: "Bar Part II — Professional Legal Training",
    period: "2017 — 2018",
    location: "Enugu, Nigeria",
    detail:
      "Professional legal training covering advocacy, legal drafting, professional ethics and corporate/property practice, completed on the path to call to the Bar.",
    highlights: ["Civil litigation procedure", "Legal drafting", "Professional conduct"],
    icon: "scales",
  },
  {
    institution: "Rivers State University",
    qualification: "Bachelor of Laws (LL.B)",
    period: "2017",
    location: "Port Harcourt, Nigeria",
    detail:
      "Undergraduate legal education across contract, property, corporate, constitutional and criminal law, with research-based coursework and moot court participation.",
    highlights: ["Contract & property law", "Corporate law", "Legal research"],
    icon: "cap",
  },
  {
    institution: "Council of Legal Education",
    qualification: "Called to the Nigerian Bar (Barrister & Solicitor of the Supreme Court of Nigeria)",
    period: "2018",
    location: "Nigeria",
    detail:
      "Admitted to practise as a Barrister and Solicitor of the Supreme Court of Nigeria following completion of professional training and the Bar examinations.",
    icon: "award",
  },
];

/**
 * Certifications.
 * ---------------------------------------------------------------------------
 * Empty until issued. The section is built as an expandable library with
 * support for an issuing organisation, date, credential ID, verification link
 * and an uploaded certificate file (see `fileUrl`).
 * Add objects to publish them — the accordion states update automatically.
 * ---------------------------------------------------------------------------
 */

export type CertificationDomain = {
  id: string;
  label: string;
  description: string;
  /** Status of study toward this credential. */
  state: "planned" | "in-progress" | "completed";
  issuingOrganisation?: string;
  issuedOn?: string;
  credentialId?: string;
  verifyUrl?: string;
  /** Path to an uploaded certificate PDF/image in /public, if any. */
  fileUrl?: string;
};

export const certificationDomains: CertificationDomain[] = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    description:
      "Applied AI, model behaviour, evaluation and responsible deployment of intelligent systems.",
    state: "in-progress",
  },
  {
    id: "ml",
    label: "Machine Learning",
    description:
      "Supervised and unsupervised learning, feature engineering, model assessment and validation.",
    state: "in-progress",
  },
  {
    id: "data-science",
    label: "Data Science",
    description:
      "Statistical analysis, exploratory data methods and communicating findings to decision-makers.",
    state: "planned",
  },
  {
    id: "python",
    label: "Python Programming",
    description:
      "Language fundamentals through to typed application code, testing and package structure.",
    state: "in-progress",
  },
  {
    id: "cloud",
    label: "Cloud Computing",
    description:
      "Deployment, storage and identity basics on a major cloud provider; cost-aware architecture.",
    state: "planned",
  },
  {
    id: "data-engineering",
    label: "Data Engineering",
    description:
      "Ingestion pipelines, schema design, orchestration and data quality guarantees.",
    state: "planned",
  },
  {
    id: "prompt-engineering",
    label: "Prompt Engineering",
    description:
      "Systematic prompt design, structured output, evaluation and guardrails for LLM features.",
    state: "completed",
    issuingOrganisation: "Self-directed study with documented evaluation notes",
    issuedOn: "2025",
  },
];

export const certificationStates: Record<
  CertificationDomain["state"],
  { label: string; tone: "accent" | "neutral" | "signal" }
> = {
  planned: { label: "Planned", tone: "neutral" },
  "in-progress": { label: "In progress", tone: "accent" },
  completed: { label: "Completed", tone: "signal" },
};
