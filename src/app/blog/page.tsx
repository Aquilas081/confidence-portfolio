import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { sortedPosts, postCategories, formatPostDate, featuredPost } from "@/content/posts";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Atmosphere } from "@/components/ui/atmosphere";
import { PostMeta } from "@/components/blog/post-meta";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Essays and notes on artificial intelligence, data science, legal technology and digital transformation by Confidence Okwelle.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const rest = sortedPosts.filter((post) => post.slug !== featuredPost.slug);

  return (
    <div className="relative">
      <Atmosphere className="h-[48rem]" />

      <header className="container-page relative pt-32 pb-12 sm:pt-36">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase transition-colors hover:text-white"
        >
          <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          Home
        </Link>

        <p className="eyebrow mt-6 text-electric-300/90">Writing</p>
        <h1 className="mt-4 max-w-2xl text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98] font-medium tracking-[-0.04em] text-white">
          Notes on AI, data and{" "}
          <span className="font-serif italic text-mist-200">the practice of law</span>.
        </h1>
        <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-mist-400">
          Written to work out ideas honestly — the reasoning, the failures and the
          open questions, not just the conclusions.
        </p>

        <div className="mt-8 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-6">
          {postCategories.map((category) => {
            const count = sortedPosts.filter((post) => post.categories.includes(category)).length;
            return (
              <span
                key={category}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.07] px-2.5 py-1 text-[0.6875rem] text-mist-400"
              >
                {category}
                <span className="font-mono text-[0.5rem] text-mist-600">{count}</span>
              </span>
            );
          })}
        </div>
      </header>

      <div className="container-page relative pb-24">
        {/* Featured */}
        <Reveal>
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group relative block overflow-hidden rounded-3xl border border-white/[0.08] bg-[radial-gradient(120%_120%_at_0%_0%,rgba(76,125,255,0.15),transparent_55%)] p-7 transition-all duration-500 hover:border-white/16 sm:p-10"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">Latest</Badge>
              {featuredPost.categories.map((category) => (
                <span key={category} className="font-mono text-[0.5625rem] tracking-[0.12em] text-mist-500 uppercase">
                  {category}
                </span>
              ))}
            </div>
            <h2 className="mt-6 max-w-2xl text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white">
              {featuredPost.title}
            </h2>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-mist-400">
              {featuredPost.excerpt}
            </p>
            <div className="mt-8 flex items-center justify-between">
              <PostMeta
                date={formatPostDate(featuredPost.date)}
                readingTime={featuredPost.readingTime}
                className="text-mist-500"
              />
              <span className="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-white">
                Read
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Archive */}
        <div className="mt-14">
          <div className="flex items-center gap-3 border-b border-white/[0.07] pb-4">
            <h2 className="font-mono text-[0.5625rem] tracking-[0.18em] text-mist-500 uppercase">
              Archive
            </h2>
            <span className="font-mono text-[0.5rem] text-mist-600">
              {rest.length} articles
            </span>
          </div>

          <ul className="divide-y divide-white/[0.06]">
            {rest.map((post, index) => (
              <li key={post.slug}>
                <Reveal delay={index * 50}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-3 py-6 transition-colors sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-start sm:gap-6"
                >
                  <PostMeta
                    date={formatPostDate(post.date)}
                    readingTime={post.readingTime}
                    className="text-mist-600 sm:pt-1"
                  />
                  <div>
                    <div className="flex flex-wrap gap-1.5">
                      {post.categories.slice(0, 2).map((category) => (
                        <span
                          key={category}
                          className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[0.4375rem] tracking-[0.1em] text-mist-500 uppercase"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2 text-[1.0625rem] leading-snug font-medium tracking-[-0.02em] text-mist-100 transition-colors group-hover:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-[0.8125rem] leading-relaxed text-mist-500">
                      {post.excerpt}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="hidden size-4 text-mist-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:block sm:mt-2"
                    aria-hidden
                  />
                </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
