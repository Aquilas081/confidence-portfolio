import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { footerNav, siteConfig } from "@/content/site";
import { GithubMark, LinkedinMark } from "@/components/ui/brand-icons";
import { CtaBand } from "@/components/sections/cta-band";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07]">
      <CtaBand />

      <div className="container-page relative">
        <div className="grid gap-10 border-t border-white/[0.07] py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-[0.7rem] border border-white/12 bg-gradient-to-br from-white/12 to-white/[0.02]">
                <span className="font-mono text-[0.7rem] font-semibold text-white">CO</span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[0.8125rem] font-medium text-white">
                  {siteConfig.name}
                </span>
                <span className="mt-1 font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase">
                  {siteConfig.claim}
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-[0.8125rem] leading-relaxed text-mist-500">
              {siteConfig.tagline}
            </p>

            <div className="mt-6 flex items-center gap-1.5">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-9 place-items-center rounded-full border border-white/10 text-mist-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <LinkedinMark className="size-[0.9rem]" />
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid size-9 place-items-center rounded-full border border-white/10 text-mist-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <GithubMark className="size-[0.9rem]" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="grid size-9 place-items-center rounded-full border border-white/10 text-mist-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <Mail className="size-[0.95rem]" aria-hidden />
              </a>
            </div>
          </div>

          <FooterColumn title="Explore" links={footerNav.explore.slice(0, 4)} />
          <FooterColumn title="More" links={footerNav.explore.slice(4)} />

          <div>
            <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
              Direct
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-mist-300 transition-colors hover:text-white"
                >
                  {siteConfig.email}
                  <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.cvPath}
                  className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-mist-300 transition-colors hover:text-white"
                >
                  Download CV
                  <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </a>
              </li>
              <li className="text-[0.8125rem] text-mist-500">{siteConfig.location}</li>
            </ul>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1">
              <span className="size-1.5 animate-pulse rounded-full bg-signal-400" />
              <span className="font-mono text-[0.5rem] tracking-[0.14em] text-mist-300 uppercase">
                Available
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.625rem] tracking-[0.06em] text-mist-600">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-[0.625rem] tracking-[0.06em] text-mist-600">
              Built with Next.js, TypeScript &amp; Tailwind
            </p>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.06em] text-mist-500 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-1.5 text-[0.8125rem] text-mist-300 transition-colors hover:text-white"
            >
              {link.label}
              <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
