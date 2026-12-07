"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Building2, ChevronDown, MapPin, Info } from "lucide-react";
import {
  experiences,
  experienceDisclaimer,
  type Experience,
} from "@/content/experience";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function ExperienceSection() {
  return (
    <Section id="experience" className="relative">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            eyebrow="Career"
            index="04"
            title={
              <>
                A practice built in{" "}
                <span className="font-serif italic text-mist-200">law</span>,
                now extending into technology.
              </>
            }
            description="Legal practice remains the foundation. Technology is the direction of travel — pursued deliberately, alongside a full professional life."
          />

          <Reveal delay={120}>
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <Info className="mt-0.5 size-3.5 shrink-0 text-mist-500" aria-hidden />
              <p className="text-[0.75rem] leading-relaxed text-mist-500">
                {experienceDisclaimer}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-gradient-to-b from-electric-400/40 via-white/10 to-transparent"
          />
          <ul className="space-y-3">
            {experiences.map((experience, index) => (
              <Reveal key={experience.company} delay={index * 70} as="li" className="relative pl-9">
                <span
                  className={cn(
                    "absolute top-6 left-0 grid size-6 place-items-center rounded-full border",
                    experience.status === "current"
                      ? "border-electric-400/40 bg-electric-500/15"
                      : "border-white/12 bg-ink-900",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      experience.status === "current"
                        ? "bg-electric-300"
                        : "bg-mist-500",
                    )}
                  />
                </span>
                <ExperienceCard experience={experience} />
              </Reveal>
            ))}
          </ul>

          <Reveal delay={120}>
            <div className="mt-3 ml-9 flex items-center gap-3 rounded-xl border border-dashed border-white/10 px-4 py-3">
              <span className="grid size-6 place-items-center rounded-full border border-white/10">
                <Briefcase className="size-3 text-mist-500" aria-hidden />
              </span>
              <p className="text-[0.75rem] text-mist-500">
                Previous roles and detailed dates are added as they are verified —
                this timeline is maintained directly in{" "}
                <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[0.6875rem] text-mist-400">
                  src/content/experience.ts
                </code>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function ExperienceCard({ experience }: { experience: Experience }) {
  const [open, setOpen] = useState(true);

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.035] to-transparent transition-colors duration-500 hover:border-white/12">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-start gap-4 p-5 text-left"
      >
        <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] transition-colors duration-500 group-hover:border-white/20">
          <Building2 className="size-4 text-mist-300" aria-hidden />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[0.9375rem] font-medium tracking-[-0.01em] text-white">
              {experience.company}
            </h3>
            {experience.status === "current" ? (
              <Badge tone="signal" dot>
                Current
              </Badge>
            ) : null}
            {experience.needsInput ? (
              <span className="rounded border border-white/[0.09] px-1.5 py-0.5 font-mono text-[0.4375rem] tracking-[0.12em] text-mist-600 uppercase">
                Details confirming
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-[0.8125rem] text-mist-300">{experience.role}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.5625rem] tracking-[0.1em] text-mist-500 uppercase">
            <span>{experience.period}</span>
            <span className="text-mist-700">·</span>
            <span>{experience.employmentType}</span>
            {experience.location ? (
              <>
                <span className="text-mist-700">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-2.5" aria-hidden />
                  {experience.location}
                </span>
              </>
            ) : null}
          </div>
        </div>

        <ChevronDown
          className={cn(
            "mt-1 size-4 shrink-0 text-mist-600 transition-transform duration-300",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/[0.06] px-5 py-4">
              <p className="text-[0.8125rem] leading-relaxed text-mist-400">
                {experience.summary}
              </p>

              <ul className="mt-3.5 space-y-2">
                {experience.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-mist-300"
                  >
                    <span className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-electric-400/60" />
                    {item}
                  </li>
                ))}
              </ul>

              {experience.achievements?.length ? (
                <div className="mt-4 rounded-lg border border-signal-400/20 bg-signal-400/[0.05] p-3">
                  <p className="font-mono text-[0.5rem] tracking-[0.16em] text-signal-400 uppercase">
                    Verified outcomes
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {experience.achievements.map((item) => (
                      <li key={item} className="text-[0.8125rem] text-mist-300">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {experience.focus.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[0.5625rem] tracking-[0.06em] text-mist-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}
