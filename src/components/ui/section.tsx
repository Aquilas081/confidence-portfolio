import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

/**
 * Section shell: consistent vertical rhythm, an eyebrow label, a serif/ sans
 * heading pair and optional supporting copy. Every section on the site uses
 * this so spacing never drifts.
 */
export function Section({
  id,
  children,
  className,
  bleed = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 py-16 sm:py-24 lg:py-28",
        className,
      )}
    >
      <div className={bleed ? "w-full" : "container-page"}>{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  actions,
  className,
  index,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  actions?: ReactNode;
  className?: string;
  index?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
          align === "center" && "sm:flex-col sm:items-center",
        )}
      >
        <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-electric-400/60" aria-hidden />
              <p className="eyebrow text-electric-300/90">{eyebrow}</p>
              {index ? (
                <span className="font-mono text-[0.625rem] text-mist-500">
                  {index}
                </span>
              ) : null}
            </div>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="mt-5 text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.04] font-medium tracking-[-0.035em] text-white">
              {title}
            </h2>
          </Reveal>
          {description ? (
            <Reveal delay={140}>
              <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-mist-300 sm:text-base">
                {description}
              </p>
            </Reveal>
          ) : null}
        </div>
        {actions ? (
          <Reveal delay={180} className="shrink-0">
            {actions}
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
