import { about } from "@/content/about";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { getIcon } from "@/components/ui/icon-map";
import { Badge } from "@/components/ui/badge";
import { SurfaceGrid } from "@/components/ui/atmosphere";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function AboutSection() {
  return (
    <Section id="about" className="relative">
      <SurfaceGrid />

      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            eyebrow={about.eyebrow}
            index="01"
            title={
              <>
                A legal mind trained to look at{" "}
                <span className="font-serif italic text-mist-200">systems</span> —
                and a builder learning to improve them.
              </>
            }
          />

          <Reveal delay={120}>
            <div className="mt-10 space-y-4">
              <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                Focus areas
              </p>
              <div className="grid gap-2">
                {about.focusAreas.map((area, index) => (
                  <div
                    key={area.title}
                    className="group flex items-start gap-4 rounded-xl border border-white/[0.06] bg-white/[0.015] p-4 transition-colors duration-500 hover:border-white/12 hover:bg-white/[0.035]"
                  >
                    <span className="mt-0.5 font-mono text-[0.5625rem] text-mist-600">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="flex items-center gap-2 text-[0.875rem] font-medium text-mist-100">
                        {area.title}
                        <span className="font-mono text-[0.5rem] tracking-[0.14em] text-electric-300/70 uppercase">
                          {area.label}
                        </span>
                      </p>
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-mist-500">
                        {area.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="text-[1.0625rem] leading-[1.7] text-mist-100 sm:text-[1.1875rem] sm:leading-[1.65]">
              {about.summary}
            </p>
          </Reveal>

          <div className="mt-7 space-y-5">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={60 + index * 40}>
                <p className="text-[0.9375rem] leading-[1.8] text-mist-400">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Currently */}
          <Reveal delay={120}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.045] to-transparent">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
                <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-400 uppercase">
                  Currently learning
                </p>
                <Badge tone="accent" dot>
                  Active
                </Badge>
              </div>
              <ul className="divide-y divide-white/[0.05]">
                {about.currently.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-3 px-5 py-3.5 text-[0.875rem] text-mist-300 transition-colors hover:bg-white/[0.03] hover:text-mist-100"
                  >
                    <span className="size-1 rounded-full bg-electric-400/70 transition-transform duration-300 group-hover:scale-150" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Principles */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {about.principles.map((principle, index) => {
              const Icon = getIcon(principle.icon);
              return (
                <Reveal key={principle.title} delay={80 + index * 60}>
                  <div className="group h-full rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-white/12 hover:bg-white/[0.035]">
                    <Icon
                      className="size-4 text-mist-400 transition-colors duration-500 group-hover:text-electric-300"
                      aria-hidden
                    />
                    <p className="mt-4 text-[0.875rem] font-medium text-mist-100">
                      {principle.title}
                    </p>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-mist-500">
                      {principle.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <Link
              href="/#experience"
              className="group mt-8 inline-flex items-center gap-2 text-[0.875rem] font-medium text-electric-300 transition-colors hover:text-white"
            >
              Read the professional timeline
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
