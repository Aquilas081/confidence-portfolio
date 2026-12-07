import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, Circle, Info } from "lucide-react";
import {
  getProject,
  projects,
  projectStatusMeta,
  type Project,
} from "@/content/projects";
import { Reveal } from "@/components/ui/reveal";
import { Badge, TechTag } from "@/components/ui/badge";
import { ProjectSchematic } from "@/components/ui/project-schematic";
import { ButtonLink } from "@/components/ui/button";
import { GithubMark } from "@/components/ui/brand-icons";
import { Atmosphere } from "@/components/ui/atmosphere";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.overview.slice(0, 180),
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${projectStatusMeta[project.status].label}`,
      description: project.overview.slice(0, 180),
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const statusMeta = projectStatusMeta[project.status];

  return (
    <div className="relative">
      <Atmosphere className="h-[46rem]" />

      <div className="container-page relative pt-32 pb-24 sm:pt-36">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase transition-colors hover:text-white"
        >
          <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          All projects
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={statusMeta.tone} dot={project.status === "in-development"}>
                {statusMeta.label}
              </Badge>
              <span className="font-mono text-[0.5625rem] tracking-[0.12em] text-mist-500 uppercase">
                {project.year}
              </span>
            </div>

            <h1 className="mt-5 text-[clamp(2.1rem,5.2vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.04em] text-white">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-mist-300">{project.subtitle}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-white/[0.09] px-2.5 py-1 font-mono text-[0.5rem] tracking-[0.12em] text-mist-400 uppercase"
                >
                  {category}
                </span>
              ))}
            </div>

            {project.disclaimer ? (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-violet-400/20 bg-violet-500/[0.07] p-4">
                <Info className="mt-0.5 size-3.5 shrink-0 text-violet-300" aria-hidden />
                <p className="text-[0.8125rem] leading-relaxed text-mist-300">
                  {project.disclaimer}
                </p>
              </div>
            ) : null}

            {project.media?.length ? (
              <Reveal className="mt-8">
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.media.map((item) => (
                    <figure
                      key={item.src}
                      className="overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900/50"
                    >
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1024px) 45vw, 100vw"
                          className="object-cover object-top"
                        />
                      </div>
                      {item.caption ? (
                        <figcaption className="border-t border-white/[0.06] px-3 py-2 font-mono text-[0.5rem] tracking-[0.08em] text-mist-500 uppercase">
                          {item.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </Reveal>
            ) : null}

            <Section title="Overview">
              <p className="text-[0.9375rem] leading-[1.8] text-mist-300">{project.overview}</p>
            </Section>

            <Section title="The problem">
              <p className="text-[0.9375rem] leading-[1.8] text-mist-300">{project.problem}</p>
            </Section>

            {project.approach ? (
              <Section title="Approach">
                <p className="text-[0.9375rem] leading-[1.8] text-mist-300">{project.approach}</p>
              </Section>
            ) : null}

            <Section title="Key features">
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature.title}
                    className="group rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-white/12"
                  >
                    <div className="flex items-center justify-between gap-2">
                      {feature.planned ? (
                        <Circle className="size-3 shrink-0 text-mist-600" aria-hidden />
                      ) : (
                        <CheckCircle2 className="size-3 shrink-0 text-signal-400" aria-hidden />
                      )}
                      <span
                        className={`ml-auto rounded px-1.5 py-0.5 font-mono text-[0.4375rem] tracking-[0.1em] uppercase ${
                          feature.planned
                            ? "border border-white/10 text-mist-500"
                            : "border border-signal-400/25 bg-signal-400/10 text-signal-400"
                        }`}
                      >
                        {feature.planned ? "Planned" : "Implemented"}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[0.875rem] font-medium text-mist-100">
                      {feature.title}
                    </p>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-mist-500">
                      {feature.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            {project.nextSteps?.length ? (
              <Section title="Next steps">
                <ol className="space-y-2">
                  {project.nextSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-white/[0.015] px-3.5 py-2.5"
                    >
                      <span className="mt-0.5 font-mono text-[0.5625rem] text-electric-300/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.8125rem] text-mist-300">{step}</span>
                    </li>
                  ))}
                </ol>
              </Section>
            ) : null}
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <ProjectSchematic project={project} />

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                Technologies
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <TechTag key={tech}>{tech}</TechTag>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                Links
              </p>
              <div className="mt-3 space-y-2">
                <ProjectLink
                  label="GitHub repository"
                  href={project.links.repo}
                  icon={<GithubMark className="size-3.5" />}
                  pending="Repository not published yet"
                />
                <ProjectLink
                  label="Live demo"
                  href={project.links.live}
                  icon={<ArrowUpRight className="size-3.5" aria-hidden />}
                  pending="No deployment yet"
                />
                {project.links.docs ? (
                  <ProjectLink
                    label="Documentation"
                    href={project.links.docs}
                    icon={<ArrowUpRight className="size-3.5" aria-hidden />}
                    pending=""
                  />
                ) : null}
              </div>
            </div>

            {typeof project.progress === "number" ? (
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
                    Build progress
                  </p>
                  <span className="font-mono text-[0.625rem] text-electric-300">
                    {project.progress}%
                  </span>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-electric-500 to-violet-400"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <p className="mt-3 text-[0.6875rem] leading-relaxed text-mist-600">
                  Self-assessed against the feature list above. Not a measure of
                  production readiness.
                </p>
              </div>
            ) : null}

            <ButtonLink href="/#contact" size="md" className="w-full">
              Discuss this project
              <ArrowUpRight className="size-3.5" aria-hidden />
            </ButtonLink>
          </aside>
        </div>

        {/* Related */}
        <div className="mt-20 border-t border-white/[0.07] pt-10">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
              More projects
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-[0.5625rem] tracking-[0.12em] text-mist-400 uppercase hover:text-white"
            >
              View all
              <ArrowUpRight className="size-3" aria-hidden />
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group rounded-xl border border-white/[0.07] bg-white/[0.015] p-4 transition-colors hover:border-white/14 hover:bg-white/[0.035]"
              >
                <Badge tone={projectStatusMeta[item.status].tone}>
                  {projectStatusMeta[item.status].label}
                </Badge>
                <p className="mt-3 text-[0.875rem] font-medium text-mist-100 group-hover:text-white">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[0.75rem] leading-relaxed text-mist-500">
                  {item.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="mt-10">
      <h2 className="mb-3 flex items-center gap-2.5 font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
        <span className="h-px w-5 bg-white/20" aria-hidden />
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

function ProjectLink({
  label,
  href,
  icon,
  pending,
}: {
  label: string;
  href?: string | null;
  icon: React.ReactNode;
  pending: string;
}) {
  if (!href) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-white/[0.08] px-3 py-2">
        <span className="flex items-center gap-2 text-[0.75rem] text-mist-500">{icon}{label}</span>
        <span className="text-right font-mono text-[0.5rem] tracking-[0.06em] text-mist-600 uppercase">
          {pending}
        </span>
      </div>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-2 rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-2 text-[0.75rem] text-mist-200 transition-colors hover:border-white/20 hover:text-white"
    >
      <span className="flex items-center gap-2">{icon}{label}</span>
      <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}
