"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  categoryCounts,
  projectCategories,
  projectStatusMeta,
  projects,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/content/projects";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge, TechTag } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { GithubMark } from "@/components/ui/brand-icons";
import { ProjectSchematic } from "@/components/ui/project-schematic";
import { cn } from "@/lib/utils";

const statusFilters: Array<{ id: "all" | ProjectStatus; label: string }> = [
  { id: "all", label: "All work" },
  { id: "in-development", label: "In development" },
  { id: "concept", label: "Concepts" },
  { id: "completed", label: "Completed" },
];

export function ProjectsSection({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [status, setStatus] = useState<"all" | ProjectStatus>("all");

  const filtered = useMemo(() => {
    const list = projects.filter((project) => {
      const matchesCategory =
        category === "all" || project.categories.includes(category);
      const matchesStatus = status === "all" || project.status === status;
      return matchesCategory && matchesStatus;
    });
    return limit ? list.slice(0, limit) : list;
  }, [category, status, limit]);

  return (
    <Section id="projects" className="relative">
      <SectionHeader
        eyebrow="Selected work"
        index="03"
        title={
          <>
            Projects, with their{" "}
            <span className="font-serif italic text-mist-200">status shown</span>.
          </>
        }
        description="A small, deliberately honest portfolio. Each project states exactly how far it has been built: concepts are designs, in-development work has partial functionality, and nothing is labelled complete until it is deployed and tested."
        actions={
          <ButtonLink href="/projects" variant="secondary" size="sm">
            All {projects.length} projects
            <ArrowUpRight className="size-3.5" aria-hidden />
          </ButtonLink>
        }
      />

      {/* Filters */}
      <Reveal delay={60}>
        <div className="mt-10 flex flex-col gap-4 border-b border-white/[0.07] pb-5">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
            <FilterChip
              active={category === "all"}
              onClick={() => setCategory("all")}
              label="All"
              count={projects.length}
            />
            {projectCategories.map((item) => {
              const count =
                categoryCounts.find((entry) => entry.category === item)?.count ?? 0;
              return (
                <FilterChip
                  key={item}
                  active={category === item}
                  onClick={() => setCategory(item)}
                  label={item}
                  count={count}
                />
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by status"
          >
            <span className="mr-1 font-mono text-[0.5rem] tracking-[0.14em] text-mist-600 uppercase">
              Status
            </span>
            {statusFilters.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setStatus(option.id)}
                aria-pressed={status === option.id}
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[0.5625rem] tracking-[0.12em] whitespace-nowrap uppercase transition-colors",
                  status === option.id
                    ? "border-white/15 bg-white/10 text-white"
                    : "border-transparent text-mist-500 hover:border-white/10 hover:text-mist-200",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Grid */}
      <div className="mt-8">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-dashed border-white/10 py-16 text-center text-sm text-mist-500"
            >
              No projects match that combination yet — which is itself an honest
              answer. Try another filter.
            </motion.p>
          ) : (
            <motion.div layout className="grid gap-5 md:grid-cols-2">
              {filtered.map((project, index) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="h-full"
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Reveal delay={100}>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-gradient-to-r from-white/[0.035] to-transparent px-5 py-5 sm:flex-row sm:items-center">
          <p className="max-w-xl text-[0.8125rem] leading-relaxed text-mist-400">
            <span className="text-mist-200">A note on this portfolio:</span>{" "}
            these are self-directed projects and learning milestones, not client
            engagements. Repositories are linked where published; where they are
            not, the project is still being built.
          </p>
          <a
            href="https://github.com/Aquilas081"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[0.8125rem] font-medium text-mist-200 transition-colors hover:text-white"
          >
            <GithubMark className="size-4" />
            Follow progress on GitHub
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.75rem] transition-all duration-300",
        active
          ? "border-white/20 bg-white/[0.08] text-white"
          : "border-white/[0.07] bg-transparent text-mist-400 hover:border-white/14 hover:text-mist-100",
      )}
    >
      {label}
      <span
        className={cn(
          "font-mono text-[0.5625rem]",
          active ? "text-electric-300" : "text-mist-600",
        )}
      >
        {count}
      </span>
    </button>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const statusMeta = projectStatusMeta[project.status];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.035] to-white/[0.01] transition-all duration-500 hover:-translate-y-1 hover:border-white/14 hover:shadow-[0_40px_100px_-50px_rgba(76,125,255,0.5)]">
      {/* Visual */}
      <div className="relative h-40 overflow-hidden border-b border-white/[0.06] bg-ink-900/60">
        {project.media?.[0] ? (
          <>
            <Image
              src={project.media[0].src}
              alt={project.media[0].alt}
              fill
              sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-950/90 to-transparent" />
          </>
        ) : (
          <ProjectSchematic project={project} compact showProgress={false} />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge tone={statusMeta.tone} dot={project.status === "in-development"}>
            {statusMeta.label}
          </Badge>
        </div>
        {typeof project.progress === "number" ? (
          <div className="absolute inset-x-3 bottom-3 flex items-center gap-2">
            <span className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-500 uppercase">
              Build
            </span>
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-electric-400 to-violet-400"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <span className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-300 uppercase">
              {project.progress}%
            </span>
          </div>
        ) : (
          <span className="absolute right-3 bottom-3 rounded border border-white/[0.09] bg-ink-950/60 px-1.5 py-0.5 font-mono text-[0.4375rem] tracking-[0.14em] text-mist-500 uppercase backdrop-blur">
            Schematic
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[1.0625rem] leading-snug font-medium tracking-[-0.02em] text-white">
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          </h3>
          <ArrowUpRight
            className="mt-0.5 size-4 shrink-0 text-mist-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
            aria-hidden
          />
        </div>

        <p className="mt-1 font-mono text-[0.5625rem] tracking-[0.1em] text-mist-500 uppercase">
          {project.year}
        </p>

        <p className="mt-3 line-clamp-3 text-[0.8125rem] leading-relaxed text-mist-400">
          {project.overview}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <TechTag key={tech}>{tech}</TechTag>
          ))}
          {project.technologies.length > 4 ? (
            <TechTag>+{project.technologies.length - 4}</TechTag>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <div className="flex flex-wrap gap-1">
            {project.categories.slice(0, 2).map((item) => (
              <span
                key={item}
                className="font-mono text-[0.5rem] tracking-[0.1em] text-mist-500 uppercase"
              >
                {item}
                {project.categories.indexOf(item) < 1 &&
                project.categories.length > 1
                  ? " /"
                  : ""}
              </span>
            ))}
          </div>
          <span className="z-10 flex items-center gap-1.5 font-mono text-[0.5rem] tracking-[0.1em] text-mist-600 uppercase">
            <Clock className="size-2.5" aria-hidden />
            {project.links.repo ? "Repo live" : "Repo pending"}
          </span>
        </div>
      </div>
    </article>
  );
}
