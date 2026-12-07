import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Tone =
  | "neutral"
  | "accent"
  | "signal"
  | "violet"
  | "outline"
  | "muted";

const tones: Record<Tone, string> = {
  neutral: "border-white/12 bg-white/[0.05] text-mist-200",
  accent: "border-electric-400/30 bg-electric-500/12 text-electric-300",
  signal: "border-signal-400/30 bg-signal-400/10 text-signal-400",
  violet: "border-violet-400/30 bg-violet-500/12 text-violet-300",
  outline: "border-white/14 bg-transparent text-mist-300",
  muted: "border-white/8 bg-white/[0.03] text-mist-400",
};

export function Badge({
  children,
  tone = "neutral",
  className,
  dot,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60" />
          <span className="relative size-1.5 rounded-full bg-current" />
        </span>
      ) : null}
      {children}
    </span>
  );
}

/** Small pill used for technology names — lighter than a badge. */
export function TechTag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-white/8 bg-white/[0.03] px-2 py-[3px] font-mono text-[0.6875rem] tracking-[-0.01em] text-mist-300",
        className,
      )}
    >
      {children}
    </span>
  );
}
