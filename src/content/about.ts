/**
 * about.ts
 * ---------------------------------------------------------------------------
 * Biography, headline stats and the principles that shape how work is done.
 * Written to be accurate: it presents developing technical competencies as
 * developing, and legal practice as the established foundation.
 * ---------------------------------------------------------------------------
 */

export const hero = {
  nameLines: ["Confidence", "Okwelle"],
  headline: {
    lead: "Building intelligent solutions at the intersection of",
    accent: ["AI, Data", "and Law."],
  },
  summary:
    "I am a multidisciplinary professional combining legal expertise, analytical thinking and emerging technical capabilities to explore how artificial intelligence and data-driven technologies can solve complex real-world problems.",
  primaryCta: { label: "Explore my projects", href: "/#projects" },
  secondaryCta: { label: "Download CV", href: "/api/cv" },
  tertiaryCta: { label: "Let's connect", href: "/#contact" },
  /** Short marquee lines under the hero. Keep them factual. */
  marquee: [
    "AI Engineering",
    "Machine Learning",
    "Data Science",
    "Data Analysis",
    "Data Engineering",
    "Legal Practice",
    "Legal Technology",
    "Python",
    "FastAPI",
    "Prompt Engineering",
    "Corporate Law",
    "Property Law",
  ],
};

/**
 * Four concrete facts for the hero strip. Each one is verifiable elsewhere on
 * the page — no rounded-up claims, no invented outcomes.
 */
export const heroMetrics = [
  { value: "2018", label: "Called to the Nigerian Bar" },
  { value: "2019", label: "Practising in corporate & property law since" },
  { value: "4", label: "Disciplines: law, data, AI, software" },
  { value: "20", label: "Technical and legal competencies listed" },
];

export const about = {
  eyebrow: "About",
  title: "A legal mind trained to look at systems — and a builder learning to improve them.",
  summary:
    "My career began in law, where I learned to reason in structures, weigh evidence and draft with precision. That same discipline now carries into technology: understanding how intelligent systems are built, how data moves through them and how automation changes the way professional work gets done.",
  paragraphs: [
    "I hold a Bachelor of Laws (LL.B) from Rivers State University and completed my professional training at the Nigerian Law School, Enugu, before being called to the Nigerian Bar in 2018. Since then I have practised around corporate and property law, supporting clients on transactions, documentation and advisory matters across firms and professional networks.",
    "Alongside practice, I have been steadily building technical capability. My work now sits across artificial intelligence, machine learning, data science, analytics and data engineering — from prompt engineering and AI tooling through to Python, FastAPI and the fundamentals of building and documenting APIs.",
    "The through-line is applied problem solving. I am interested in how technology improves the professions that run on documents, rules and judgement: legal services, business operations, research and advisory work. Where process is repetitive or data is unstructured, I want to understand it well enough to design something better.",
    "I work honestly about where I am. My legal practice is established; my engineering practice is developing deliberately, project by project, with each one documented and each competency tested in public rather than claimed in advance.",
  ],
  /** These are presented as developing, not as senior experience. */
  currently: [
    "Studying machine learning foundations and model evaluation",
    "Building a FastAPI-based JSON diff & validation tool",
    "Exploring retrieval-augmented and agentic AI workflows",
    "Studying data engineering patterns for small, real datasets",
  ],
  principles: [
    {
      title: "Evidence over adjectives",
      body: "Claims should be verifiable. Work is documented, limitations are stated, and project status is always explicit.",
      icon: "shield" as const,
    },
    {
      title: "Law as a design constraint",
      body: "Compliance, privacy and liability are not afterthoughts in intelligent systems — they are requirements from the first sketch.",
      icon: "scale" as const,
    },
    {
      title: "Depth before breadth",
      body: "A small number of well-understood systems is worth more than a long list of tutorials half-finished.",
      icon: "layers" as const,
    },
    {
      title: "Clarity is the deliverable",
      body: "Whether it is a contract, a dataset or a dashboard, the value is in how clearly it lets someone decide.",
      icon: "terminal" as const,
    },
  ],
  focusAreas: [
    {
      label: "Intelligence",
      title: "AI & Machine Learning",
      body: "Prompt engineering, AI tooling, automation and the fundamentals of applied machine learning.",
    },
    {
      label: "Evidence",
      title: "Data & Analytics",
      body: "Analysis, visualisation, research and the pipelines that make data trustworthy.",
    },
    {
      label: "Judgement",
      title: "Law & Policy",
      body: "Corporate and property law practice, legal research and technology governance.",
    },
  ],
};
