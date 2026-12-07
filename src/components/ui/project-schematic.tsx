import { ArrowRight, ChevronDown, Cpu, FileJson, FileSpreadsheet, FileText, ScanText } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/**
 * ProjectSchematic
 * ---------------------------------------------------------------------------
 * Auto-generated architecture diagram built from `project.schematic`.
 *
 * This exists so a project card never has to pretend to have a screenshot.
 * It is labelled "schematic" in the UI and is visually distinct from any real
 * product capture. When you add genuine screenshots to `project.media`, the
 * detail page shows those first and this diagram drops to a secondary panel.
 * ---------------------------------------------------------------------------
 */

function iconFor(text: string) {
  const value = text.toLowerCase();
  if (value.includes("json")) return FileJson;
  if (value.includes("contract") || value.includes("document")) return FileText;
  if (value.includes("listing") || value.includes("data")) return FileSpreadsheet;
  if (value.includes("intake")) return ScanText;
  return Cpu;
}

export function ProjectSchematic({
  project,
  compact = false,
  showProgress,
  className,
}: {
  project: Project;
  compact?: boolean;
  /** Cards place the progress bar over the artwork; disable it here then. */
  showProgress?: boolean;
  className?: string;
}) {
  const schematic = project.schematic ?? {
    input: "Input",
    process: ["Process", "Validate", "Report"],
    output: "Output",
  };
  const InputIcon = iconFor(schematic.input);

  if (compact) {
    return (
      <div
        className={cn("relative flex size-full items-center justify-center px-4", className)}
        aria-hidden="true"
      >
        <DiagramBackdrop />
        <div className="relative flex w-full max-w-[22rem] items-center gap-2">
          <Node label={schematic.input} icon={<InputIcon className="size-3" />} />
          <Connector />
          <div className="flex flex-1 flex-col gap-1">
            {schematic.process.slice(0, 3).map((step, index) => (
              <span
                key={step}
                className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[0.5rem] tracking-[0.08em] whitespace-nowrap text-mist-400 uppercase"
              >
                <span className="text-electric-300/70">{index + 1}</span>
                {step}
              </span>
            ))}
          </div>
          <Connector />
          <Node label={schematic.output} accent />
        </div>

        {showProgress === false ? null : (
          <span className="absolute right-3 bottom-2 font-mono text-[0.4375rem] tracking-[0.16em] text-mist-600 uppercase">
            Schematic
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900/50 p-6",
        className,
      )}
    >
      <DiagramBackdrop />
      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
            Intended architecture
          </p>
          <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.4375rem] tracking-[0.14em] text-mist-500 uppercase">
            Schematic — not a screenshot
          </span>
        </div>

        <div className="mt-6 space-y-2">
          <Row label="01 · Input" icon={<InputIcon className="size-3.5" />}>
            {schematic.input}
          </Row>

          <div className="ml-[1.55rem] h-3 w-px bg-gradient-to-b from-white/20 to-transparent" />

          {schematic.process.map((step, index) => (
            <div key={step}>
              <Row
                label={`0${index + 2} · ${index === schematic.process.length - 1 ? "Report" : "Process"}`}
                muted
              >
                {step}
              </Row>
              {index < schematic.process.length - 1 ? (
                <div className="ml-[1.55rem] flex h-3 items-center">
                  <ChevronDown className="size-3 -translate-x-1/2 text-white/20" aria-hidden />
                </div>
              ) : null}
            </div>
          ))}

          <div className="ml-[1.55rem] h-3 w-px bg-gradient-to-b from-white/20 to-transparent" />

          <Row
            label={`0${schematic.process.length + 2} · Output`}
            icon={<ArrowRight className="size-3.5" />}
            accent
          >
            {schematic.output}
          </Row>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  children,
  icon,
  muted,
  accent,
}: {
  label: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  muted?: boolean;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border px-3 py-2.5",
        accent
          ? "border-electric-400/25 bg-electric-500/[0.08]"
          : muted
            ? "border-white/[0.06] bg-white/[0.02]"
            : "border-white/[0.08] bg-white/[0.035]",
      )}
    >
      <span className="font-mono text-[0.5rem] tracking-[0.1em] whitespace-nowrap text-mist-500 uppercase">
        {label}
      </span>
      <span className="ml-auto flex items-center gap-2 text-[0.8125rem] text-mist-200">
        {children}
        {icon ? <span className={accent ? "text-electric-300" : "text-mist-500"}>{icon}</span> : null}
      </span>
    </div>
  );
}

function Node({
  label,
  icon,
  accent,
}: {
  label: string;
  icon?: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <span
      className={cn(
        "flex max-w-[5.5rem] flex-col items-center gap-1 rounded-lg border px-2 py-2 text-center",
        accent
          ? "border-electric-400/25 bg-electric-500/[0.08] text-electric-300"
          : "border-white/[0.08] bg-white/[0.035] text-mist-300",
      )}
    >
      {icon ? <span className="opacity-70">{icon}</span> : null}
      <span className="font-mono text-[0.4375rem] leading-tight tracking-[0.06em] uppercase">
        {label}
      </span>
    </span>
  );
}

function Connector() {
  return (
    <span className="relative h-px w-3 shrink-0 bg-white/15">
      <span className="absolute -top-[2px] right-0 size-1 rotate-45 border-t border-r border-white/30" />
    </span>
  );
}

function DiagramBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, #000, transparent 85%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, #000, transparent 85%)",
      }}
    />
  );
}
