/**
 * skills.ts
 * ---------------------------------------------------------------------------
 * Skills grouped by discipline.
 *
 * HOW TO UPDATE
 * -------------
 * 1. Add or remove a skill object inside any category.
 * 2. `level` is an honest self-assessment, 1-5:
 *      1 = exploring      2 = learning      3 = working knowledge
 *      4 = applied       5 = advanced
 *    Levels map to the words "Exploring / Learning / Working knowledge /
 *    Applied / Advanced" in the UI, so a level is never misread as experience.
 * 3. `since` accepts "2024" or "2024-06" and is rendered next to the bar.
 * 4. Re-order categories / skills freely — the UI adapts.
 *
 * Categories can also be added, e.g. a new "Cloud & DevOps" group.
 * ---------------------------------------------------------------------------
 */

export type SkillLevel = 1 | 2 | 3 | 4 | 5;
export type SkillTrack = "tech" | "legal";

export type Skill = {
  name: string;
  level: SkillLevel;
  /** Short, honest context line shown on hover / expand. */
  note?: string;
  /** Optional: what it is currently used for. */
  context?: string;
  since?: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  short: string;
  description: string;
  track: SkillTrack;
  icon: "brain" | "code" | "chart" | "scale";
  skills: Skill[];
};

export const skillLevelLabels: Record<SkillLevel, string> = {
  1: "Exploring",
  2: "Learning",
  3: "Working knowledge",
  4: "Applied",
  5: "Advanced",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai",
    title: "Artificial Intelligence & Machine Learning",
    short: "AI & ML",
    description:
      "Applied work with language models, automation and the foundations of supervised learning.",
    track: "tech",
    icon: "brain",
    skills: [
      {
        name: "Artificial Intelligence",
        level: 3,
        note: "Model behaviour, evaluation and applied workflows",
        context: "AI tooling, feasibility scoping",
      },
      {
        name: "Machine Learning",
        level: 2,
        note: "Supervised learning fundamentals, train/validation splits, metrics",
        context: "Coursework & notebooks",
      },
      {
        name: "Prompt Engineering",
        level: 4,
        note: "Structured prompting, role/system design, output constraints",
        context: "Research & document workflows",
      },
      {
        name: "AI Tools & Applications",
        level: 4,
        note: "LLM assistants, document processing, retrieval",
        context: "Daily workflow",
      },
      {
        name: "AI-powered Automation",
        level: 3,
        note: "Chaining tools and APIs for repeatable tasks",
        context: "Drafting & research pipelines",
      },
    ],
  },
  {
    id: "engineering",
    title: "Programming & Software Development",
    short: "Software",
    description:
      "Writing services, not just scripts: typed Python, explicit contracts, tested endpoints.",
    track: "tech",
    icon: "code",
    skills: [
      {
        name: "Python",
        level: 3,
        note: "Scripting, data handling, Pydantic-style typed models",
        context: "Data & backend work",
      },
      {
        name: "FastAPI",
        level: 3,
        note: "Routing, request validation, OpenAPI documentation",
        context: "JSON Diff & Validation Tool",
      },
      {
        name: "Software Development Fundamentals",
        level: 2,
        note: "Version control, project layout, debugging, testing habits",
        context: "Ongoing study",
      },
      {
        name: "API Development",
        level: 2,
        note: "REST design, status codes, validation and error contracts",
        context: "In progress",
      },
    ],
  },
  {
    id: "data",
    title: "Data & Analytics",
    short: "Data",
    description:
      "Turning unstructured and semi-structured material into something that answers a question.",
    track: "tech",
    icon: "chart",
    skills: [
      {
        name: "Data Analysis",
        level: 3,
        note: "Cleaning, aggregation, descriptive statistics",
        context: "Research datasets",
      },
      {
        name: "Data Science",
        level: 2,
        note: "Exploratory analysis, feature thinking, model scoring",
        context: "Learning path",
      },
      {
        name: "Data Engineering",
        level: 2,
        note: "Ingestion, schema design, scheduling concepts",
        context: "Foundations",
      },
      {
        name: "Data Visualisation",
        level: 3,
        note: "Clear charts and dashboards for non-technical readers",
        context: "Reporting",
      },
      {
        name: "Research & Data Processing",
        level: 4,
        note: "Source verification, structured extraction, citation discipline",
        context: "Legal research heritage",
      },
    ],
  },
  {
    id: "legal",
    title: "Professional & Legal",
    short: "Legal",
    description:
      "Established practice: research, drafting and advisory work on corporate and property matters.",
    track: "legal",
    icon: "scale",
    skills: [
      {
        name: "Legal Research",
        level: 5,
        note: "Statute, case law and regulatory analysis",
        context: "Barrister & solicitor practice",
      },
      {
        name: "Legal Drafting",
        level: 5,
        note: "Contracts, deeds, agreements and formal correspondence",
        context: "Practice",
      },
      {
        name: "Corporate Law",
        level: 4,
        note: "Company structure, compliance, transaction documentation",
        context: "Sagitarian Law Firm",
      },
      {
        name: "Property Law",
        level: 4,
        note: "Title, conveyancing, leases and land documentation",
        context: "Practice focus",
      },
      {
        name: "Analytical Thinking",
        level: 4,
        note: "Issue framing, argument structuring, risk weighting",
        context: "Cross-disciplinary",
      },
      {
        name: "Problem Solving",
        level: 4,
        note: "Practical, constraint-aware solutions for clients",
        context: "Cross-disciplinary",
      },
    ],
  },
];

/** Non-skill capabilities surfaced as a short supporting list. */
export const workingLanguages = {
  human: ["English (professional fluency)", "Nigerian Pidgin"],
  technical: ["Python", "SQL (foundational)", "Markdown", "JSON", "Git"],
};
