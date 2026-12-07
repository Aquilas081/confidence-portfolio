import { ArrowUpRight, Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/content/site";

export function CtaBand() {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.07]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 120% at 50% 120%, rgba(76,125,255,0.16), transparent 60%), radial-gradient(60% 100% at 85% 0%, rgba(139,92,246,0.12), transparent 60%)",
        }}
      />
      <div className="container-page relative py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-electric-300/80 uppercase">
              Next step
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.035em] text-white">
              If you are building at the edge of law and technology,{" "}
              <span className="font-serif italic text-mist-300">let&apos;s talk</span>.
            </h2>
            <p className="mt-4 max-w-lg text-[0.875rem] leading-relaxed text-mist-400">
              Hiring, collaborating or commissioning legal work — a short message
              is the fastest way in.
            </p>
          </Reveal>

          <Reveal delay={100} className="w-full lg:w-auto">
            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href="/#contact" size="lg">
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href={siteConfig.cvPath} variant="secondary" size="lg">
                <Download className="size-4" aria-hidden />
                Download CV
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
