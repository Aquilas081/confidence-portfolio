/**
 * site.ts
 * ---------------------------------------------------------------------------
 * Global site identity, navigation and contact endpoints.
 * This is the one file most people need to touch after cloning.
 * ---------------------------------------------------------------------------
 */

export const siteConfig = {
  name: "Confidence Okwelle",
  shortName: "Confidence Okwelle",
  initials: "CO",
  role: "AI Engineer · Data Professional · Legal Practitioner",
  tagline: "Engineering Intelligent Solutions Through AI, Data, and Legal Innovation.",
  claim: "Law · Data · Artificial Intelligence",
  location: "Port Harcourt, Nigeria",
  availability: "Open to international roles & collaborations",
  languages: ["English (fluent)", "Nigerian Pidgin"],
  email: "confidenceokwelle24@gmail.com",
  /** Canonical production URL — update when the domain is live. */
  url: "https://confidenceokwelle.com",
  description:
    "Confidence Okwelle is a Nigerian legal practitioner and developing AI engineer working at the intersection of law, data and artificial intelligence.",
  keywords: [
    "Confidence Okwelle",
    "AI Engineer",
    "Data Scientist",
    "Data Analyst",
    "Data Engineer",
    "Legal Practitioner",
    "Legal Technology",
    "Legal Tech Nigeria",
    "Machine Learning",
    "Python",
    "FastAPI",
    "Nigerian Bar",
    "Property Law",
    "Corporate Law",
    "Portfolio",
  ],
  socials: {
    github: "https://github.com/Aquilas081",
    linkedin: "https://linkedin.com/in/confidence-okwelle-205996180",
    email: "confidenceokwelle24@gmail.com",
    x: null as string | null,
  },
  /** Path to the CV served by /api/cv (built from src/content/cv.ts). */
  cvPath: "/api/cv",
  /**
   * Professional portrait. Drop a photo at /public/profile/portrait.jpg and set
   * this to "/profile/portrait.jpg" to replace the typographic placeholder.
   */
  portrait: null as string | null,
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Index shown in the desktop nav rail. */
  index: string;
};

export const navItems: NavItem[] = [
  { label: "About", href: "/#about", index: "01" },
  { label: "Expertise", href: "/#expertise", index: "02" },
  { label: "Projects", href: "/#projects", index: "03" },
  { label: "Experience", href: "/#experience", index: "04" },
  { label: "Education", href: "/#education", index: "05" },
  { label: "Services", href: "/#services", index: "06" },
  { label: "Insights", href: "/#insights", index: "07" },
  { label: "Contact", href: "/#contact", index: "08" },
];

export const footerNav = {
  explore: navItems,
  more: [
    { label: "All Projects", href: "/projects" },
    { label: "Writing", href: "/blog" },
    { label: "Download CV", href: siteConfig.cvPath },
  ],
};
