import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredPost, sortedPosts, formatPostDate } from "@/content/posts";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PostMeta } from "@/components/blog/post-meta";

export function InsightsSection() {
  const rest = sortedPosts.filter((post) => post.slug !== featuredPost.slug).slice(0, 3);

  return (
    <Section id="insights" className="relative">
      <SectionHeader
        eyebrow="Writing"
        index="07"
        title={
          <>
            Thinking in{" "}
            <span className="font-serif italic text-mist-200">public</span>.
          </>
        }
        description="Notes on AI, data and the practice of law — written to work out ideas, not to perform certainty."
        actions={
          <ButtonLink href="/blog" variant="secondary" size="sm">
            All writing
            <ArrowUpRight className="size-3.5" aria-hidden />
          </ButtonLink>
        }
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
        {/* Feature */}
        <Reveal>
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(120%_100%_at_0%_0%,rgba(76,125,255,0.14),transparent_58%)] p-7 transition-all duration-500 hover:border-white/16 hover:shadow-[0_40px_100px_-50px_rgba(76,125,255,0.6)] sm:p-9"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-violet-500/10 blur-3xl transition-opacity duration-700 group-hover:opacity-150"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="accent">Featured</Badge>
                {featuredPost.categories.slice(0, 2).map((category) => (
                  <span
                    key={category}
                    className="font-mono text-[0.5625rem] tracking-[0.12em] text-mist-500 uppercase"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <h3 className="mt-6 max-w-md text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.14] font-medium tracking-[-0.03em] text-white">
                {featuredPost.title}
              </h3>
              <p className="mt-4 max-w-md text-[0.875rem] leading-relaxed text-mist-400">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="relative mt-8 flex items-center justify-between">
              <PostMeta
                date={formatPostDate(featuredPost.date)}
                readingTime={featuredPost.readingTime}
                className="text-mist-500"
              />
              <span className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* List */}
        <div className="flex flex-col gap-2">
          {rest.map((post, index) => (
            <Reveal key={post.slug} delay={80 + index * 60}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.015] p-5 transition-all duration-400 hover:border-white/12 hover:bg-white/[0.035]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {post.categories.slice(0, 2).map((category) => (
                        <span
                          key={category}
                          className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.1em] text-mist-500 uppercase"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 text-mist-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden
                    />
                  </div>
                  <h3 className="mt-3 text-[1rem] leading-snug font-medium tracking-[-0.015em] text-mist-100 transition-colors group-hover:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-relaxed text-mist-500">
                    {post.excerpt}
                  </p>
                </div>
                <PostMeta
                  date={formatPostDate(post.date)}
                  readingTime={post.readingTime}
                  className="text-mist-600"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
