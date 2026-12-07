import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, projectStatusMeta, categoryCounts } from "@/content/projects";
import { ProjectCard } from "@/components/sections/projects";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Atmosphere } from "@/components/ui/atmosphere";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected AI, data, software and legal technology projects by Confidence Okwelle — each clearly labelled as concept, in development or completed.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const groups = [
    { status: "in-development" as const, items: projects.filter((p) => p.status === "in-development") },
    { status: "concept" as const, items: projects.filter((p) => p.status === "concept") },
    { status: "completed" as const, items: projects.filter((p) => p.status === "completed") },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="relative">
      <Atmosphere className="h-[52rem]" />

      <header className="container-page relative pt-32 pb-12 sm:pt-36">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase transition-colors hover:text-white"
        >
          <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          Home
        </Link>

        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-electric-300/90">Project archive</p>
            <h1 className="mt-4 max-w-2xl text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98] font-medium tracking-[-0.04em] text-white">
              Everything I&apos;ve built,{" "}
              <span className="font-serif italic text-mist-200">and how far</span>.
            </h1>
            <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-mist-400">
              {projects.length} projects across AI, machine learning, data, software
              and legal technology. Status is stated up front: what works, what is
              in progress, and what is still a document.
            </p>
          </div>

          <dl className="flex shrink-0 gap-6">
            {groups.map((group) => (
              <div key={group.status}>
                <dt className="font-mono text-[0.5rem] tracking-[0.14em] text-mist-500 uppercase">
                  {projectStatusMeta[group.status].label}
                </dt>
                <dd className="mt-1 font-serif text-2xl text-white">
                  {String(group.items.length).padStart(2, "0")}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-6">
          {categoryCounts.map((entry) => (
            <span
              key={entry.category}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] px-2.5 py-1 text-[0.6875rem] text-mist-400"
            >
              {entry.category}
              <span className="font-mono text-[0.5rem] text-mist-600">{entry.count}</span>
            </span>
          ))}
        </div>
      </header>

      <div className="container-page relative pb-24">
        <div className="space-y-16">
          {groups.map((group) => (
            <section key={group.status} aria-labelledby={`group-${group.status}`}>
              <div className="mb-5 flex items-center gap-3">
                <Badge tone={projectStatusMeta[group.status].tone} dot={group.status === "in-development"}>
                  {projectStatusMeta[group.status].label}
                </Badge>
                <h2
                  id={`group-${group.status}`}
                  className="font-mono text-[0.5625rem] tracking-[0.14em] text-mist-500 uppercase"
                >
                  {projectStatusMeta[group.status].description}
                </h2>
                <span className="h-px flex-1 bg-white/[0.07]" />
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {group.items.map((project, index) => (
                  <Reveal key={project.slug} delay={index * 60} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[0.9375rem] font-medium text-white">
                Working on something in this space?
              </p>
              <p className="mt-1 text-[0.8125rem] text-mist-400">
                I am open to collaborations, research partnerships and roles.
              </p>
            </div>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/14 px-4 py-2.5 text-[0.8125rem] font-medium text-white transition-colors hover:bg-white/[0.06]"
            >
              Get in touch
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
