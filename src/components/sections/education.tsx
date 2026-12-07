"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  Info,
  Plus,
  Upload,
} from "lucide-react";
import {
  certificationDomains,
  certificationStates,
  education,
  type CertificationDomain,
} from "@/content/experience";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/components/ui/icon-map";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function EducationSection() {
  return (
    <Section id="education" className="relative">
      <SectionHeader
        eyebrow="Foundation"
        index="05"
        title={
          <>
            Education, admission and{" "}
            <span className="font-serif italic text-mist-200">continuous study</span>.
          </>
        }
        description="A legal qualification earned in full, followed by an ongoing, documented path into AI, data and engineering."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        {/* Academic record */}
        <div>
          <p className="mb-4 font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
            Academic & professional qualification
          </p>

          <ol className="relative space-y-3">
            <span
              aria-hidden
              className="absolute top-3 bottom-3 left-[1.125rem] w-px bg-gradient-to-b from-white/15 via-white/10 to-transparent"
            />
            {education.map((item, index) => {
              const Icon = getIcon(item.icon);
              return (
                <Reveal key={item.qualification} delay={index * 70} as="li">
                  <div className="group relative flex gap-5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-500 hover:border-white/12 hover:bg-white/[0.04]">
                    <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-white/12 bg-ink-900">
                      <Icon className="size-4 text-electric-300/80" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[0.5625rem] tracking-[0.14em] text-mist-500 uppercase">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="mt-1 text-[0.9375rem] leading-snug font-medium text-white">
                        {item.qualification}
                      </h3>
                      <p className="mt-0.5 text-[0.8125rem] text-mist-400">
                        {item.institution}
                      </p>
                      <p className="mt-2 text-[0.8125rem] leading-relaxed text-mist-500">
                        {item.detail}
                      </p>
                      {item.highlights?.length ? (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.08em] text-mist-500 uppercase"
                            >
                              {highlight}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>

          <Reveal delay={120}>
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/[0.07] bg-gradient-to-r from-electric-500/[0.06] to-transparent p-4">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-electric-400/25">
                <FileCheck2 className="size-3.5 text-electric-300" aria-hidden />
              </span>
              <p className="text-[0.75rem] leading-relaxed text-mist-400">
                <span className="text-mist-200">
                  Barrister &amp; Solicitor of the Supreme Court of Nigeria
                </span>{" "}
                — admitted 2018. Legal practice continues alongside technical
                development, with a focus on property and corporate matters.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Certifications library */}
        <CertificationLibrary />
      </div>
    </Section>
  );
}

function CertificationLibrary() {
  const [openId, setOpenId] = useState<string | null>("ai");

  const completed = certificationDomains.filter((d) => d.state === "completed").length;
  const inProgress = certificationDomains.filter((d) => d.state === "in-progress").length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
          Professional development library
        </p>
        <div className="flex items-center gap-3 font-mono text-[0.5625rem] tracking-[0.1em] text-mist-600 uppercase">
          <span>{completed} completed</span>
          <span className="text-mist-700">·</span>
          <span>{inProgress} in progress</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.07]">
        {certificationDomains.map((domain) => (
          <CertificationRow
            key={domain.id}
            domain={domain}
            open={openId === domain.id}
            onToggle={() => setOpenId((value) => (value === domain.id ? null : domain.id))}
          />
        ))}
      </div>

      <Reveal delay={100}>
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-dashed border-white/10 px-4 py-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-white/10 text-mist-500">
              <Upload className="size-3.5" aria-hidden />
            </span>
            <div>
              <p className="text-[0.8125rem] text-mist-300">
                Certificates are uploaded as they are issued
              </p>
              <p className="mt-1 text-[0.75rem] leading-relaxed text-mist-500">
                Each record supports an issuing organisation, date, credential ID,
                verification link and a certificate file. Nothing is listed as
                complete until the certificate exists.
              </p>
            </div>
          </div>
          <Badge tone="muted" className="shrink-0 self-start">
            Structure ready
          </Badge>
        </div>
      </Reveal>

      <Reveal delay={140}>
        <a
          href="#contact"
          className="group mt-4 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-mist-300 transition-colors hover:text-white"
        >
          <Plus className="size-3.5" aria-hidden />
          Suggest a programme or certification
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </div>
  );
}

function CertificationRow({
  domain,
  open,
  onToggle,
}: {
  domain: CertificationDomain;
  open: boolean;
  onToggle: () => void;
}) {
  const meta = certificationStates[domain.state];
  const tone = meta.tone === "signal" ? "signal" : meta.tone === "accent" ? "accent" : "muted";

  return (
    <div className="border-b border-white/[0.06] last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={cn(
          "group flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors duration-300",
          open ? "bg-white/[0.035]" : "hover:bg-white/[0.02]",
        )}
      >
        <span
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-md border transition-colors duration-300",
            domain.state === "completed"
              ? "border-signal-400/30 bg-signal-400/10 text-signal-400"
              : domain.state === "in-progress"
                ? "border-electric-400/30 bg-electric-500/10 text-electric-300"
                : "border-white/10 bg-white/[0.02] text-mist-500",
          )}
        >
          {domain.state === "completed" ? (
            <FileCheck2 className="size-3.5" aria-hidden />
          ) : (
            <Plus className="size-3.5" aria-hidden />
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[0.875rem] font-medium text-mist-100">
            {domain.label}
          </span>
        </span>

        <Badge tone={tone} dot={domain.state === "in-progress"}>
          {meta.label}
        </Badge>

        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 text-mist-600 transition-transform duration-300",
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
            transition={{ duration: 0.28, ease }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/[0.05] bg-ink-950/40 px-4 py-4 pl-14">
              <p className="text-[0.8125rem] leading-relaxed text-mist-400">
                {domain.description}
              </p>

              {domain.issuingOrganisation || domain.issuedOn ? (
                <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                  {domain.issuingOrganisation ? (
                    <div>
                      <dt className="font-mono text-[0.5rem] tracking-[0.14em] text-mist-600 uppercase">
                        Issuing organisation
                      </dt>
                      <dd className="mt-0.5 text-[0.8125rem] text-mist-200">
                        {domain.issuingOrganisation}
                      </dd>
                    </div>
                  ) : null}
                  {domain.issuedOn ? (
                    <div>
                      <dt className="font-mono text-[0.5rem] tracking-[0.14em] text-mist-600 uppercase">
                        Date
                      </dt>
                      <dd className="mt-0.5 text-[0.8125rem] text-mist-200">
                        {domain.issuedOn}
                      </dd>
                    </div>
                  ) : null}
                  {domain.credentialId ? (
                    <div>
                      <dt className="font-mono text-[0.5rem] tracking-[0.14em] text-mist-600 uppercase">
                        Credential ID
                      </dt>
                      <dd className="mt-0.5 font-mono text-[0.75rem] text-mist-300">
                        {domain.credentialId}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}

              <div className="mt-3 flex flex-wrap items-center gap-3">
                {domain.verifyUrl ? (
                  <a
                    href={domain.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-electric-300 hover:text-white"
                  >
                    Verify credential
                    <ExternalLink className="size-3" aria-hidden />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[0.6875rem] text-mist-600">
                    <Info className="size-3" aria-hidden />
                    Verification link will appear once issued
                  </span>
                )}
                {domain.fileUrl ? (
                  <a
                    href={domain.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-mist-200 hover:text-white"
                  >
                    View certificate
                    <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
