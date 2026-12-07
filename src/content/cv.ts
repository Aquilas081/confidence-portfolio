/**
 * cv.ts
 * ---------------------------------------------------------------------------
 * Structured CV content, rendered to a real PDF by /api/cv (pdf-lib).
 * Updating this file updates every "Download CV" button on the site —
 * there is no separate document to keep in sync.
 * ---------------------------------------------------------------------------
 */

export const cv = {
  name: "Confidence Okwelle",
  headline: "Legal Practitioner · AI & Data Professional (Developing)",
  tagline: "Engineering intelligent solutions through AI, data and legal innovation.",
  location: "Port Harcourt, Nigeria",
  email: "confidenceokwelle24@gmail.com",
  links: [
    { label: "LinkedIn", value: "linkedin.com/in/confidence-okwelle-205996180" },
    { label: "GitHub", value: "github.com/Aquilas081" },
    { label: "Portfolio", value: "confidenceokwelle.com" },
  ],
  profile: [
    "Multidisciplinary professional combining four years of legal practice with a developing technical practice in artificial intelligence, data science, analytics and data engineering.",
    "Called to the Nigerian Bar in 2018 and trained in corporate and property law. Currently building applied technical capability through self-directed projects, structured study and a cohort-based learning programme, with a focus on how intelligent systems can improve legal, research and business workflows.",
    "Committed to stating capability honestly: legal practice is established; engineering competency is developing deliberately, project by project.",
  ],
  experience: [
    {
      org: "Learn2Earn / Talent Nation",
      role: "Learning & Development Track",
      period: "2024 — Present",
      location: "Remote",
      bullets: [
        "Progressing through a structured technology and professional development programme.",
        "Applying newly acquired technical skills to legal and data-oriented problems.",
      ],
    },
    {
      org: "African Bar Association",
      role: "Legal Professional Member / Contributor",
      period: "2020 — Present",
      location: "Pan-African network",
      bullets: [
        "Engaged with continental legal practice dialogue and continued professional development.",
        "Monitored legal reform, commercial practice and legal technology developments.",
      ],
    },
    {
      org: "Sagitarian Law Firm",
      role: "Legal Practitioner",
      period: "2019 — Present",
      location: "Port Harcourt, Nigeria",
      bullets: [
        "Property law: title review, conveyancing support, lease and land documentation.",
        "Corporate law: company documentation, commercial agreements and compliance correspondence.",
        "Legal research, formal opinions, drafting and client advisory across matters.",
      ],
    },
  ],
  projects: [
    {
      name: "JSON Diff & Validation Tool (in development)",
      stack: "Python, FastAPI, Pydantic, JSON Schema",
      bullets: [
        "A Python API that recursively compares two JSON documents and reports semantic changes with JSON paths.",
        "Layered schema validation returns precise, path-aware error locations.",
      ],
    },
    {
      name: "Legal Document Intelligence (concept)",
      stack: "Python, LLM APIs, embeddings, retrieval",
      bullets: [
        "Designed retrieval-first workflow for clause comparison across contract sets, with attributed outputs.",
      ],
    },
  ],
  education: [
    {
      org: "Nigerian Law School, Enugu",
      role: "Bar Part II — Professional Legal Training",
      period: "2017 — 2018",
      location: "Enugu, Nigeria",
    },
    {
      org: "Rivers State University",
      role: "Bachelor of Laws (LL.B)",
      period: "2017",
      location: "Port Harcourt, Nigeria",
    },
    {
      org: "Council of Legal Education",
      role: "Called to the Nigerian Bar — Barrister & Solicitor of the Supreme Court of Nigeria",
      period: "2018",
      location: "Nigeria",
    },
  ],
  skills: [
    {
      label: "Artificial Intelligence & Machine Learning",
      value:
        "Artificial intelligence, machine learning fundamentals, prompt engineering, AI tools & applications, AI-powered automation",
    },
    {
      label: "Programming",
      value: "Python, FastAPI, API development, software development fundamentals, Git",
    },
    {
      label: "Data",
      value:
        "Data analysis, data science fundamentals, data engineering foundations, data visualisation, research & data processing",
    },
    {
      label: "Legal",
      value:
        "Legal research, legal drafting, corporate law, property law, analytical thinking, problem solving",
    },
  ],
  certifications: [
    {
      label: "Prompt Engineering",
      value: "Self-directed study with documented evaluation notes (2025)",
    },
    {
      label: "In progress",
      value:
        "Artificial intelligence, machine learning and Python programming certifications — in study",
    },
  ],
  interests: [
    "Applied AI for professional services",
    "Legal technology & technology governance",
    "Corporate and property law",
    "Data-driven decision making",
  ],
  note: "References available on request. Employment dates for current roles are indicative pending verification.",
} as const;
