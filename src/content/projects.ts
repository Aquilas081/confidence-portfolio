/**
 * projects.ts
 * ---------------------------------------------------------------------------
 * Project portfolio. Ordered by status then recency.
 *
 * HONESTY RULE
 * ------------
 * Every project declares a `status`. Nothing here is presented as finished
 * unless it is. `status: "in-development"` shows a live progress chip,
 * `"concept"` is clearly labelled as designed-but-not-built, and `"completed"`
 * should only be used once a project is genuinely finished, tested and
 * deployable.
 *
 * HOW TO UPDATE
 * -------------
 * 1. Add an object to `projects` below.
 * 2. `slug` becomes the URL: /projects/<slug>
 * 3. `links.repo` / `links.live` may be left null — the UI then shows a
 *    "not published yet" state instead of a dead link.
 * 4. `media` accepts screenshots already placed in /public/projects/. Without
 *    media, a generated architecture schematic is rendered automatically and
 *    labelled as a schematic — never as a product screenshot.
 * ---------------------------------------------------------------------------
 */

export type ProjectCategory =
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Data Analytics"
  | "Data Engineering"
  | "Software Development"
  | "Legal Technology";

export const projectCategories: ProjectCategory[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Analytics",
  "Data Engineering",
  "Software Development",
  "Legal Technology",
];

export type ProjectStatus = "completed" | "in-development" | "concept";

export const projectStatusMeta: Record<
  ProjectStatus,
  { label: string; description: string; tone: "signal" | "accent" | "neutral" }
> = {
  completed: {
    label: "Completed",
    description: "Built, tested and documented",
    tone: "signal",
  },
  "in-development": {
    label: "In development",
    description: "Actively being built — partial functionality",
    tone: "accent",
  },
  concept: {
    label: "Concept",
    description: "Designed and specified, not yet built",
    tone: "neutral",
  },
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  year: string;
  overview: string;
  problem: string;
  approach?: string;
  technologies: string[];
  features: {
    title: string;
    body: string;
    /** true = specified but not yet shipped. */
    planned?: boolean;
  }[];
  nextSteps?: string[];
  links: {
    repo?: string | null;
    live?: string | null;
    docs?: string | null;
  };
  media?: {
    src: string;
    alt: string;
    caption?: string;
  }[];
  /** Schematic labels for the generated architecture diagram. */
  schematic?: {
    input: string;
    process: string[];
    output: string;
  };
  /** Progress 0-100 for in-development projects. */
  progress?: number;
  featured?: boolean;
  /** Set when the project is a demonstration of a competency, not client work. */
  disclaimer?: string;
};

export const projects: Project[] = [
  {
    slug: "fastapi-json-diff-validation-tool",
    title: "JSON Diff & Validation Tool",
    subtitle: "A Python API for comparing and validating structured data",
    status: "in-development",
    categories: ["Software Development", "Data Engineering", "Data Analytics"],
    year: "2025 — Present",
    overview:
      "A FastAPI service that accepts two JSON documents and returns a structured report of what changed — added, removed and modified keys, with type-aware comparison — alongside schema validation so malformed payloads are rejected before they reach downstream systems.",
    problem:
      "JSON is the lingua franca of APIs, configuration and data exchange, yet comparing two versions is done with brittle string diffs or by eye. String diffs report formatting noise instead of semantic change, and they cannot tell a shifted value from a changed type. Teams need a deterministic, readable answer to one question: what actually changed, and is either document still valid?",
    approach:
      "Model the request and response with typed schemas, compare recursively rather than textually, and return a machine-readable diff plus a flat human summary. Validation is layered on top so the same endpoint answers 'what changed' and 'is this still acceptable'.",
    technologies: ["Python", "FastAPI", "Pydantic", "JSON Schema", "Uvicorn"],
    features: [
      {
        title: "Recursive, type-aware diff",
        body: "Keys are walked as trees, so nested additions, removals and modifications are reported with their full JSON path and the type of change.",
        planned: true,
      },
      {
        title: "Schema validation endpoint",
        body: "Payloads are validated against a supplied JSON Schema, returning precise error locations rather than a single pass/fail.",
        planned: true,
      },
      {
        title: "Human-readable summary",
        body: "Every response includes a flattened summary usable in review comments or CI logs.",
        planned: true,
      },
      {
        title: "Interactive OpenAPI docs",
        body: "FastAPI's generated documentation doubles as the interface specification and a live console.",
      },
      {
        title: "Deterministic, testable output",
        body: "Stable ordering and explicit types make responses safe to snapshot-test and diff in CI.",
        planned: true,
      },
    ],
    nextSteps: [
      "Complete the recursive comparison engine and path-aware reporting",
      "Add JSON Schema validation with structured error locations",
      "Write a pytest suite covering nested arrays, nulls and type changes",
      "Publish the repository with a README and example payloads",
      "Deploy a read-only demo instance",
    ],
    links: { repo: null, live: null, docs: null },
    schematic: {
      input: "Two JSON documents",
      process: ["Validate", "Normalise", "Recursive diff", "Report"],
      output: "Structured diff + errors",
    },
    progress: 55,
    featured: true,
    disclaimer:
      "This project is under active development. Endpoints and response shapes may change; no public deployment exists yet.",
  },
  {
    slug: "legal-document-intelligence",
    title: "Legal Document Intelligence",
    subtitle: "Retrieval-assisted review of contracts and case files",
    status: "concept",
    categories: ["Artificial Intelligence", "Legal Technology", "Machine Learning"],
    year: "Planned",
    overview:
      "A designed workflow for extracting and comparing clauses across contract sets, surfacing obligations, unusual terms and internal inconsistencies for a lawyer to review — not a replacement for that review.",
    problem:
      "Contract review is slow, repetitive and easy to do inconsistently. Relevant clauses are buried in long documents, and the same obligation can be worded differently across a set. Junior lawyers spend hours re-reading documents when what is needed is a reliable index and a diff against a house standard.",
    approach:
      "Retrieval first, generation second: index clause text with embeddings, retrieve against a query or standard clause, then have a language model propose a comparison that a practitioner verifies. Every output is attributed to a source paragraph.",
    technologies: [
      "Python",
      "LLM APIs",
      "Embeddings & vector search",
      "PDF parsing",
      "FastAPI",
    ],
    features: [
      {
        title: "Clause segmentation",
        body: "Split documents into numbering-aware segments so citations point to real clause numbers.",
        planned: true,
      },
      {
        title: "Retrieval over a document set",
        body: "Semantic search across a folder of contracts to find comparable obligations.",
        planned: true,
      },
      {
        title: "Attributed comparisons",
        body: "Every generated statement links to the source clause, with confidence and gaps shown explicitly.",
        planned: true,
      },
      {
        title: "Human-in-the-loop review",
        body: "Outputs are framed as review notes for a qualified practitioner, with an audit trail of what was suggested.",
        planned: true,
      },
    ],
    nextSteps: [
      "Scope a narrow first use case: lease agreement comparison",
      "Build a small, legally shareable test corpus",
      "Prototype segmentation and retrieval before any generation",
    ],
    links: {},
    schematic: {
      input: "Contract set",
      process: ["Parse", "Chunk by clause", "Embed", "Retrieve", "Draft review notes"],
      output: "Attributed comparisons",
    },
    disclaimer:
      "Concept stage. No software has been built yet; this page documents the intended design and its limits.",
  },
  {
    slug: "property-market-analytics",
    title: "Property Market Analytics",
    subtitle: "A small pipeline that makes listing data queryable",
    status: "concept",
    categories: ["Data Engineering", "Data Analytics", "Machine Learning"],
    year: "Planned",
    overview:
      "An end-to-end mini pipeline — scrape or ingest listings, clean and model them, then answer questions about rent and sale trends by area, size and property type.",
    problem:
      "Property advice is often anecdotal. Listing data exists, but it is scattered, inconsistently formatted and rarely turned into something repeatable. A structured dataset would let questions about pricing and demand be answered with evidence.",
    approach:
      "Ingest to raw storage, validate and normalise into a tidy schema, then aggregate into a small analytics layer with a dashboard on top. Built to be schedulable rather than one-off.",
    technologies: ["Python", "pandas", "SQL", "Data validation", "Visualisation"],
    features: [
      {
        title: "Ingestion with source tracking",
        body: "Every record keeps its source and retrieval date so results stay reproducible.",
        planned: true,
      },
      {
        title: "Schema validation on load",
        body: "Bad records are quarantined with reasons instead of silently corrupting aggregates.",
        planned: true,
      },
      {
        title: "Area-level analytics",
        body: "Median rent and price per square metre by neighbourhood, with sample size shown.",
        planned: true,
      },
      {
        title: "Trend dashboard",
        body: "A concise visual layer built for a non-technical reader.",
        planned: true,
      },
    ],
    nextSteps: [
      "Confirm data source and legal basis for collection",
      "Design the minimal schema and validation rules",
      "Build ingestion, then the analytics layer",
    ],
    links: {},
    schematic: {
      input: "Listings",
      process: ["Ingest", "Validate", "Normalise", "Model", "Aggregate"],
      output: "Trend dashboard",
    },
    disclaimer:
      "Concept stage. Included to show planned data engineering scope; no dataset or dashboard has been published.",
  },
  {
    slug: "legal-workflow-automation",
    title: "Legal Workflow Automation",
    subtitle: "Turning recurring drafting work into reviewed templates",
    status: "concept",
    categories: ["Artificial Intelligence", "Legal Technology"],
    year: "Planned",
    overview:
      "A specification for automating the repetitive parts of legal drafting — intake, document assembly and first-pass research summaries — while keeping a qualified lawyer as the author of record.",
    problem:
      "Much legal work repeats: the same letters, the same due-diligence checklists, the same research starting points. Time spent retyping is time not spent on judgement, and manual repetition is where inconsistencies creep in.",
    approach:
      "Map the process, identify stable inputs, then automate assembly with guardrails. Anything that constitutes advice remains a human step, and generated text is always marked for review.",
    technologies: ["Prompt engineering", "Python", "Document automation", "API integration"],
    features: [
      {
        title: "Structured intake",
        body: "A single form captures the facts a document needs, replacing scattered email threads.",
        planned: true,
      },
      {
        title: "Template assembly",
        body: "Approved clauses are assembled from verified inputs, with variable highlighting.",
        planned: true,
      },
      {
        title: "Research brief generator",
        body: "First-pass issue summaries with cited sources for a lawyer to verify.",
        planned: true,
      },
      {
        title: "Review gate",
        body: "Nothing leaves the workflow without an explicit human approval step and audit note.",
        planned: true,
      },
    ],
    nextSteps: [
      "Select one high-frequency document type",
      "Define the approval gate and disclaimer policy",
      "Prototype intake and assembly before automation of research",
    ],
    links: {},
    schematic: {
      input: "Client intake",
      process: ["Structure", "Assemble", "Draft", "Review"],
      output: "Approved document",
    },
    disclaimer:
      "Concept stage. No workflow has been deployed for clients; this is a design specification only.",
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const featuredProject = projects.find((project) => project.featured);

export const projectsByStatus = (status: ProjectStatus) =>
  projects.filter((project) => project.status === status);

/** Category counts used by the filter bar. */
export const categoryCounts = projectCategories.map((category) => ({
  category,
  count: projects.filter((project) => project.categories.includes(category))
    .length,
}));
