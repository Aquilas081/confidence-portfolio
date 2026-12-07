import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteNav } from "@/components/layout/nav";
import { SiteFooter } from "@/components/layout/footer";
import { siteConfig } from "@/content/site";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://confidenceokwelle.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteConfig.name} — AI Engineer, Data Professional & Legal Practitioner`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: baseUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: `${siteConfig.name} Portfolio`,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: baseUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Law, Data & Artificial Intelligence`,
    description: siteConfig.tagline,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Law, Data & AI`,
    description: siteConfig.tagline,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04060d" },
    { media: "(prefers-color-scheme: light)", color: "#04060d" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: baseUrl,
  email: `mailto:${siteConfig.email}`,
  jobTitle: "Legal Practitioner · AI & Data Professional",
  description: siteConfig.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Port Harcourt",
    addressCountry: "NG",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Rivers State University" },
    { "@type": "EducationalOrganization", name: "Nigerian Law School, Enugu" },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
    "Data Analysis",
    "Data Engineering",
    "Property Law",
    "Corporate Law",
    "Legal Technology",
    "Python",
    "FastAPI",
  ],
  sameAs: [siteConfig.socials.linkedin, siteConfig.socials.github],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink-950"
        >
          Skip to content
        </a>

        <SiteNav />

        <main id="main" className="relative">
          {children}
        </main>

        <SiteFooter />

        <script
          type="application/ld+json"
          // Static, build-time JSON — safe to inline.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
