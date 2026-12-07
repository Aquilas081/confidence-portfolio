"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import {
  serviceAvailabilityMeta,
  serviceProcess,
  services,
  type Service,
  type ServiceAvailability,
} from "@/content/services";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getIcon } from "@/components/ui/icon-map";
import { cn } from "@/lib/utils";

const groups: ServiceAvailability[] = ["available", "developing"];

export function ServicesSection() {
  const [active, setActive] = useState<Service["id"]>(services[0].id);
  const activeService = services.find((service) => service.id === active) ?? services[0];

  return (
    <Section id="services" className="relative">
      <SectionHeader
        eyebrow="Engagement"
        index="06"
        title={
          <>
            What I can help with{" "}
            <span className="font-serif italic text-mist-200">today</span> — and
            where I&apos;m building next.
          </>
        }
        description="Legal advisory is established practice and available now. Technical services are developing capabilities: I work on them carefully, scope them honestly, and say so when something is outside my current depth."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
        {/* Service list, grouped by availability */}
        <div className="space-y-8">
          {groups.map((group) => {
            const meta = serviceAvailabilityMeta[group];
            const items = services.filter((service) => service.availability === group);
            return (
              <div key={group}>
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      group === "available" ? "bg-signal-400" : "bg-violet-400",
                    )}
                  />
                  <p className="font-mono text-[0.5625rem] tracking-[0.18em] uppercase"
                     style={{ color: group === "available" ? "#58e0c3" : "#c9b8ff" }}>
                    {meta.label}
                  </p>
                  <span className="h-px flex-1 bg-white/[0.07]" />
                  <span className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-600 uppercase">
                    {meta.description}
                  </span>
                </div>

                <div className="space-y-2">
                  {items.map((service, index) => {
                    const Icon = getIcon(service.icon);
                    const isActive = service.id === active;
                    return (
                      <Reveal key={service.id} delay={index * 50}>
                        <button
                          type="button"
                          onMouseEnter={() => setActive(service.id)}
                          onFocus={() => setActive(service.id)}
                          onClick={() => setActive(service.id)}
                          aria-pressed={isActive}
                          className={cn(
                            "group relative flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all duration-400",
                            isActive
                              ? "border-white/14 bg-white/[0.05]"
                              : "border-white/[0.06] bg-transparent hover:border-white/10 hover:bg-white/[0.025]",
                          )}
                        >
                          {isActive ? (
                            <motion.span
                              layoutId="service-active"
                              className="absolute inset-y-3 left-0 w-[2px] rounded-full bg-gradient-to-b from-electric-300 to-violet-400"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            />
                          ) : null}
                          <span
                            className={cn(
                              "mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border transition-colors duration-300",
                              isActive
                                ? "border-white/15 bg-white/[0.06] text-white"
                                : "border-white/[0.08] bg-white/[0.02] text-mist-400",
                            )}
                          >
                            <Icon className="size-3.5" aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-[0.9375rem] font-medium text-mist-100">
                                {service.title}
                              </span>
                              <ArrowUpRight className="size-3.5 shrink-0 text-mist-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                            </span>
                            <span className="mt-1 block text-[0.8125rem] leading-relaxed text-mist-500">
                              {service.summary}
                            </span>
                          </span>
                        </button>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
              <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                Engagement detail
              </p>
              <Badge
                tone={activeService.availability === "available" ? "signal" : "violet"}
                dot
              >
                {serviceAvailabilityMeta[activeService.availability].label}
              </Badge>
            </div>

            <div className="p-5">
              <h3 className="text-lg leading-snug font-medium tracking-[-0.02em] text-white">
                {activeService.title}
              </h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-mist-400">
                {activeService.summary}
              </p>

              <p className="mt-5 font-mono text-[0.5rem] tracking-[0.16em] text-mist-500 uppercase">
                What you get
              </p>
              <ul className="mt-2.5 space-y-2">
                {activeService.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-mist-300">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-electric-300/80" aria-hidden />
                    {outcome}
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-mono text-[0.5rem] tracking-[0.16em] text-mist-500 uppercase">
                Typical deliverables
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeService.deliverables.map((deliverable) => (
                  <span
                    key={deliverable}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[0.5625rem] text-mist-300"
                  >
                    {deliverable}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="font-mono text-[0.5rem] tracking-[0.14em] text-mist-600 uppercase">
                  Best suited to
                </p>
                <p className="mt-1 text-[0.8125rem] text-mist-300">
                  {activeService.idealFor}
                </p>
              </div>

              <ButtonLink
                href="/#contact"
                size="md"
                variant={activeService.availability === "available" ? "primary" : "secondary"}
                className="mt-5 w-full"
              >
                {activeService.availability === "available"
                  ? "Request this service"
                  : "Discuss this capability"}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </ButtonLink>

              {activeService.availability === "developing" ? (
                <p className="mt-3 text-center text-[0.6875rem] leading-relaxed text-mist-600">
                  Developing capability — scoped as a collaboration, with
                  limitations agreed up front.
                </p>
              ) : null}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Process */}
      <Reveal delay={80}>
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/[0.07]">
          <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.025] px-5 py-3">
            <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-400 uppercase">
              How an engagement runs
            </p>
            <span className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-600 uppercase">
              4 stages
            </span>
          </div>
          <div className="grid divide-y divide-white/[0.06] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {serviceProcess.map((step) => (
              <div key={step.step} className="group relative p-5 transition-colors duration-500 hover:bg-white/[0.02]">
                <span className="font-mono text-[0.5625rem] text-electric-300/70">
                  {step.step}
                </span>
                <p className="mt-2 text-[0.875rem] font-medium text-mist-100">
                  {step.title}
                </p>
                <p className="mt-1.5 text-[0.75rem] leading-relaxed text-mist-500">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
