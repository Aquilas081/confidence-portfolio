"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { hero, heroMetrics, about } from "@/content/about";
import { siteConfig } from "@/content/site";
import { Atmosphere } from "@/components/ui/atmosphere";
import { GithubMark, LinkedinMark } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { Portrait } from "@/components/sections/portrait";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease },
  });

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <Atmosphere />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.82fr)] lg:gap-16 xl:gap-24">
          {/* ---------------------------------------------------------- */}
          {/* Copy                                                       */}
          {/* ---------------------------------------------------------- */}
          <div className="relative">
            <motion.div {...rise(0.05)} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-3.5 pl-2 backdrop-blur-md">
                <span className="relative flex size-5 items-center justify-center rounded-full bg-signal-400/15">
                  <span className="size-1.5 animate-pulse rounded-full bg-signal-400" />
                </span>
                <span className="font-mono text-[0.625rem] tracking-[0.14em] text-mist-200 uppercase">
                  Available for opportunities
                </span>
              </span>
              <span className="hidden items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.12em] text-mist-500 uppercase sm:inline-flex">
                <MapPin className="size-3" aria-hidden />
                {siteConfig.location}
              </span>
            </motion.div>

            {/* Name */}
            <h1 className="mt-7 text-[clamp(2.9rem,9.2vw,6.4rem)] leading-[0.9] font-medium tracking-[-0.045em] text-white">
              {hero.nameLines.map((line, index) => (
                <motion.span
                  key={line}
                  className="block overflow-hidden"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.12 }}
                >
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: "102%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1.05, delay: 0.12 + index * 0.11, ease }}
                  >
                    {line}
                  </motion.span>
                </motion.span>
              ))}
            </h1>

            {/* Discipline rail */}
            <motion.div {...rise(0.34)} className="mt-6 flex items-center gap-3">
              <span className="h-px w-6 bg-gradient-to-r from-electric-400 to-violet-400" aria-hidden />
              <p className="font-mono text-[0.625rem] tracking-[0.2em] text-mist-300 uppercase sm:text-[0.6875rem]">
                AI Engineer
                <span className="mx-2 text-mist-600">|</span>
                Data Professional
                <span className="mx-2 text-mist-600">|</span>
                Legal Practitioner
              </p>
            </motion.div>

            {/* Headline */}
            <motion.p
              {...rise(0.42)}
              className="mt-8 max-w-xl text-[clamp(1.35rem,2.7vw,1.9rem)] leading-[1.25] font-normal tracking-[-0.025em] text-balance text-mist-100"
            >
              Building intelligent solutions at the intersection of{" "}
              <span className="font-serif text-[1.12em] leading-[0.9] text-gradient-accent italic">
                AI, Data
              </span>{" "}
              and{" "}
              <span className="font-serif text-[1.12em] leading-[0.9] text-gradient-accent italic">
                Law.
              </span>
            </motion.p>

            <motion.p
              {...rise(0.5)}
              className="mt-6 max-w-lg text-[0.9375rem] leading-[1.75] text-mist-400"
            >
              {hero.summary}
            </motion.p>

            {/* Actions */}
            <motion.div
              {...rise(0.58)}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <ButtonLink href={hero.primaryCta.href} size="lg" className="w-full sm:w-auto">
                {hero.primaryCta.label}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink
                href={hero.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Download className="size-4" aria-hidden />
                {hero.secondaryCta.label}
              </ButtonLink>
              <Link
                href={hero.tertiaryCta.href}
                className="group inline-flex h-[3.25rem] items-center justify-center gap-2 px-2 text-[0.9375rem] font-medium text-mist-300 transition-colors hover:text-white sm:justify-start"
              >
                {hero.tertiaryCta.label}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Socials */}
            <motion.div
              {...rise(0.66)}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.07] pt-6"
            >
              <span className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                Find me
              </span>
              <div className="flex items-center gap-1.5">
                <SocialLink
                  href={siteConfig.socials.linkedin}
                  label="LinkedIn"
                  external
                >
                  <LinkedinMark className="size-[0.9rem]" />
                </SocialLink>
                <SocialLink href={siteConfig.socials.github} label="GitHub" external>
                  <GithubMark className="size-[0.9rem]" />
                </SocialLink>
                <SocialLink href={`mailto:${siteConfig.email}`} label="Email">
                  <Mail className="size-[0.95rem]" aria-hidden />
                </SocialLink>
              </div>
              <span className="ml-auto hidden font-mono text-[0.625rem] text-mist-500 sm:block">
                {siteConfig.email}
              </span>
            </motion.div>
          </div>

          {/* ---------------------------------------------------------- */}
          {/* Portrait + floating detail                                 */}
          {/* ---------------------------------------------------------- */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease }}
            className="relative mx-auto w-full max-w-[26rem] lg:max-w-none"
          >
            <Portrait />

            {/* Status card — kept in flow so it never covers the plate's
                discipline footer. */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05, ease }}
              className="glass-panel mt-4 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                  <Sparkles className="size-3.5 text-electric-300" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase">
                    Currently
                  </p>
                  <p className="mt-1 text-[0.8125rem] leading-snug text-mist-200">
                    {about.currently[0]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-white/[0.07] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                <div className="flex -space-x-1.5">
                  {["AI", "DA", "LW"].map((tag) => (
                    <span
                      key={tag}
                      className="grid size-6 place-items-center rounded-full border border-ink-900 bg-ink-700 font-mono text-[0.5rem] tracking-wide text-mist-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-[0.6875rem] whitespace-nowrap text-mist-500">
                  three disciplines
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Metrics strip */}
        <motion.dl
          {...rise(0.8)}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] sm:mt-24 lg:grid-cols-4"
        >
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="group relative bg-ink-950/80 px-5 py-6 transition-colors duration-500 hover:bg-ink-900/90"
            >
              <dt className="font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase">
                {metric.label}
              </dt>
              <dd className="mt-2 font-serif text-3xl leading-none text-white">
                {metric.value}
              </dd>
              <span className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-electric-400/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
  external,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-mist-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
    >
      {children}
    </a>
  );
}
