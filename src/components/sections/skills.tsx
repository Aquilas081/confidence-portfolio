"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import {
  skillCategories,
  skillLevelLabels,
  workingLanguages,
  type SkillCategory,
} from "@/content/skills";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/components/ui/icon-map";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function SkillsSection() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const [view, setView] = useState<"categories" | "matrix">("categories");
  const active =
    skillCategories.find((category) => category.id === activeId) ??
    skillCategories[0];

  const totalSkills = useMemo(
    () => skillCategories.reduce((sum, category) => sum + category.skills.length, 0),
    [],
  );

  return (
    <Section id="expertise" className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />

      <SectionHeader
        eyebrow="Expertise"
        index="02"
        title={
          <>
            Capability, stated{" "}
            <span className="font-serif italic text-mist-200">honestly</span>.
          </>
        }
        description={
          <>
            {totalSkills} competencies across four disciplines. Every level is a
            self-assessment — a working knowledge is not claimed as mastery, and
            a developing skill is labelled as developing.
          </>
        }
        actions={
          <div
            className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1"
            role="group"
            aria-label="Skill view"
          >
            {(["categories", "matrix"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setView(option)}
                aria-pressed={view === option}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 font-mono text-[0.625rem] tracking-[0.12em] uppercase transition-colors duration-300",
                  view === option ? "text-ink-950" : "text-mist-400 hover:text-white",
                )}
              >
                {view === option ? (
                  <motion.span
                    layoutId="skill-view-pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{option}</span>
              </button>
            ))}
          </div>
        }
      />

      <div className="mt-12">
        <AnimatePresence mode="wait" initial={false}>
          {view === "categories" ? (
            <motion.div
              key="categories"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease }}
              className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14"
            >
              {/* Category rail */}
              <div
                role="group"
                aria-label="Skill categories"
                className="flex snap-x gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {skillCategories.map((category) => {
                  const Icon = getIcon(category.icon);
                  const isActive = category.id === active.id;
                  return (
                    <button
                      key={category.id}
                      aria-pressed={isActive}
                      onClick={(event) => {
                        setActiveId(category.id);
                        // On mobile the rail scrolls horizontally: keep the
                        // chosen card visible.
                        event.currentTarget.scrollIntoView({
                          behavior: "smooth",
                          block: "nearest",
                          inline: "nearest",
                        });
                      }}
                      className={cn(
                        "group relative flex min-w-[15rem] snap-start flex-col gap-2 rounded-xl border p-4 text-left transition-all duration-300 lg:min-w-0",
                        isActive
                          ? "border-white/14 bg-white/[0.055]"
                          : "border-white/[0.06] bg-transparent hover:border-white/12 hover:bg-white/[0.025]",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <Icon
                          className={cn(
                            "size-4 transition-colors duration-300",
                            isActive ? "text-electric-300" : "text-mist-500",
                          )}
                          aria-hidden
                        />
                        <span className="font-mono text-[0.5625rem] text-mist-600">
                          {String(category.skills.length).padStart(2, "0")}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "text-[0.875rem] leading-snug font-medium transition-colors",
                          isActive ? "text-white" : "text-mist-300",
                        )}
                      >
                        {category.title}
                      </span>
                      {isActive ? (
                        <motion.span
                          layoutId="skill-active-marker"
                          className="absolute inset-y-3 -left-px w-[2px] rounded-full bg-gradient-to-b from-electric-300 to-violet-400"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {/* Skill list */}
              <div className="min-h-[26rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease }}
                  >
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.07] pb-5">
                      <div>
                        <h3 className="text-xl font-medium tracking-[-0.02em] text-white">
                          {active.title}
                        </h3>
                        <p className="mt-1.5 max-w-lg text-[0.875rem] text-mist-400">
                          {active.description}
                        </p>
                      </div>
                      <Badge tone={active.track === "legal" ? "violet" : "accent"}>
                        {active.track === "legal" ? "Established" : "Developing"}
                      </Badge>
                    </div>

                    <ul className="mt-2 divide-y divide-white/[0.05]">
                      {active.skills.map((skill, index) => (
                        <SkillRow
                          key={skill.name}
                          skill={skill}
                          index={index}
                        />
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <Reveal delay={100}>
                  <div className="mt-8 flex flex-col gap-4 rounded-xl border border-dashed border-white/10 bg-white/[0.012] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-white/10 text-mist-400">
                        <Plus className="size-3.5" aria-hidden />
                      </span>
                      <p className="text-[0.8125rem] leading-relaxed text-mist-400">
                        This list grows as competencies are verified. New skills
                        are added to a single content file —{" "}
                        <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.6875rem] text-mist-300">
                          src/content/skills.ts
                        </code>
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease }}
            >
              <SkillMatrix />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Languages */}
        <Reveal delay={80}>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] sm:grid-cols-2">
            <div className="bg-ink-950/70 p-5">
              <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                Languages
              </p>
              <p className="mt-2 text-[0.875rem] text-mist-200">
                {workingLanguages.human.join(" · ")}
              </p>
            </div>
            <div className="bg-ink-950/70 p-5">
              <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                Tools & formats
              </p>
              <p className="mt-2 font-mono text-[0.8125rem] text-mist-300">
                {workingLanguages.technical.join(" · ")}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function SkillRow({
  skill,
  index,
}: {
  skill: SkillCategory["skills"][number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const percent = (skill.level / 5) * 100;

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group flex w-full items-center gap-4 py-3.5 text-left"
      >
        <span className="w-5 shrink-0 font-mono text-[0.5625rem] text-mist-600">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-3">
            <span className="truncate text-[0.9375rem] font-medium tracking-[-0.01em] text-mist-100 transition-colors group-hover:text-white">
              {skill.name}
            </span>
            <span className="sr-only">{skillLevelLabels[skill.level]}</span>
            <span
              aria-hidden
              className="hidden font-mono text-[0.5625rem] tracking-[0.12em] text-mist-500 uppercase sm:block"
            >
              {skillLevelLabels[skill.level]}
            </span>
          </span>

          {/* Level bar */}
          <span className="mt-2 flex items-center gap-2">
            <span className="relative flex h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.07]">
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-electric-500 to-violet-400"
                initial={reduce ? false : { width: 0 }}
                whileInView={{ width: `${percent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.05 * index, ease }}
              />
            </span>
            <span className="w-8 text-right font-mono text-[0.5625rem] text-mist-600">
              {skill.level}/5
            </span>
          </span>
        </span>

        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 text-mist-600 transition-transform duration-300 group-hover:text-mist-400",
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
            <div className="mb-3 ml-9 flex flex-col gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                {skill.note ? (
                  <p className="text-[0.8125rem] text-mist-300">{skill.note}</p>
                ) : null}
                {skill.context ? (
                  <p className="mt-1 font-mono text-[0.5625rem] tracking-[0.1em] text-mist-500 uppercase">
                    {skill.context}
                  </p>
                ) : null}
              </div>
              <Badge tone="muted" className="self-start sm:self-center">
                {skillLevelLabels[skill.level]}
              </Badge>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

function SkillMatrix() {
  const levels: Array<{ level: 1 | 2 | 3 | 4 | 5; color: string }> = [
    { level: 1, color: "#8b5cf6" },
    { level: 2, color: "#a98bff" },
    { level: 3, color: "#7ba6ff" },
    { level: 4, color: "#58e0c3" },
    { level: 5, color: "#c9b8ff" },
  ];

  const rows = skillCategories.map((category) => {
    const counts = levels.map(({ level }) => ({
      level,
      count: category.skills.filter((skill) => skill.level === level).length,
    }));
    return { category, counts, total: category.skills.length };
  });

  const totals = levels.map(({ level }) => ({
    level,
    count: skillCategories.reduce(
      (sum, category) => sum + category.skills.filter((s) => s.level === level).length,
      0,
    ),
  }));
  const grandTotal = totals.reduce((sum, entry) => sum + entry.count, 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-white/[0.025] px-5 py-3.5">
        <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-400 uppercase">
          Capability distribution
        </p>
        <p className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-600 uppercase">
          {grandTotal} skills · 5 levels
        </p>
      </div>

      <div className="divide-y divide-white/[0.05]">
        {rows.map(({ category, counts, total }, rowIndex) => {
          const Icon = getIcon(category.icon);
          return (
            <div
              key={category.id}
              className="grid gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02] sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_3rem] sm:items-center"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="size-3.5 shrink-0 text-mist-500" aria-hidden />
                <div>
                  <p className="text-[0.8125rem] font-medium text-mist-100">
                    {category.short}
                  </p>
                  <p className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-600 uppercase">
                    {total} skills
                  </p>
                </div>
              </div>

              <div>
                <div className="flex h-2 overflow-hidden rounded-full bg-white/[0.05]">
                  {counts.map(({ level, count }) =>
                    count > 0 ? (
                      <motion.span
                        key={level}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(count / total) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.05 * rowIndex, ease }}
                        style={{
                          background:
                            levels.find((entry) => entry.level === level)?.color,
                          opacity: 0.75,
                        }}
                        className="h-full first:rounded-l-full last:rounded-r-full"
                        title={`${skillLevelLabels[level]}: ${count}`}
                      />
                    ) : null,
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                  {counts
                    .filter((entry) => entry.count > 0)
                    .map(({ level, count }) => (
                      <span
                        key={level}
                        className="font-mono text-[0.5rem] tracking-[0.06em] text-mist-500 uppercase"
                      >
                        {skillLevelLabels[level]} · {count}
                      </span>
                    ))}
                </div>
              </div>

              <p className="hidden text-right font-serif text-xl text-mist-200 sm:block">
                {total}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.07] bg-ink-900/70 px-5 py-3">
        <span className="font-mono text-[0.5625rem] tracking-[0.14em] text-mist-500 uppercase">
          Levels
        </span>
        {levels.map((entry) => (
          <span
            key={entry.level}
            className="flex items-center gap-1.5 text-[0.6875rem] text-mist-400"
          >
            <span
              className="size-1.5 rounded-full"
              style={{ background: entry.color }}
            />
            {skillLevelLabels[entry.level]}
          </span>
        ))}
        <a
          href="/#contact"
          className="ml-auto inline-flex items-center gap-1 text-[0.6875rem] text-mist-400 transition-colors hover:text-white"
        >
          Discuss a skill gap
          <ArrowUpRight className="size-3" aria-hidden />
        </a>
      </div>
    </div>
  );
}
