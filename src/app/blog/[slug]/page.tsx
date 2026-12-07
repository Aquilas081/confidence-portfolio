import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  formatPostDate,
  getAdjacentPosts,
  getPost,
  posts,
} from "@/content/posts";
import { Markdown } from "@/components/blog/markdown";
import { PostMeta } from "@/components/blog/post-meta";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/content/site";
import { LinkedinMark } from "@/components/ui/brand-icons";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: post.tags,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [siteConfig.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { newer, older } = getAdjacentPosts(slug);
  const wordCount = post.body.split(/\s+/).length;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Person", name: siteConfig.name },
    keywords: post.tags.join(", "),
    wordCount,
  };

  return (
    <article className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]"
        style={{
          background:
            "radial-gradient(80% 100% at 50% 0%, rgba(76,125,255,0.13), transparent 65%)",
        }}
      />

      <div className="container-page pt-32 pb-24 sm:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            All writing
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap gap-1.5">
              {post.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-white/[0.09] px-2.5 py-1 font-mono text-[0.5rem] tracking-[0.12em] text-mist-400 uppercase"
                >
                  {category}
                </span>
              ))}
            </div>

            <h1 className="mt-5 text-[clamp(2rem,5vw,3.4rem)] leading-[1.04] font-medium tracking-[-0.04em] text-white">
              {post.title}
            </h1>

            <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-mist-400">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.07] py-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full border border-white/12 bg-gradient-to-br from-white/12 to-white/[0.02] font-mono text-[0.625rem] font-semibold text-white">
                  CO
                </span>
                <div>
                  <p className="text-[0.8125rem] font-medium text-mist-100">{siteConfig.name}</p>
                  <PostMeta
                    date={formatPostDate(post.date)}
                    readingTime={post.readingTime}
                    className="mt-0.5 text-mist-600"
                  />
                </div>
              </div>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  `${siteConfig.url}/blog/${post.slug}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[0.75rem] text-mist-300 transition-colors hover:border-white/25 hover:text-white"
              >
                <LinkedinMark className="size-3" />
                Share
              </a>
            </div>
          </header>

          <Reveal className="mt-10">
            <Markdown>{post.body}</Markdown>
          </Reveal>

          {/* Author card */}
          <Reveal className="mt-14">
            <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/12 bg-gradient-to-br from-electric-500/20 to-violet-500/10 font-mono text-sm font-semibold text-white">
                CO
              </span>
              <div className="flex-1">
                <p className="text-[0.9375rem] font-medium text-white">{siteConfig.name}</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-mist-500">
                  Legal practitioner and developing AI engineer writing about the
                  intersection of law, data and intelligent systems.
                </p>
              </div>
              <Link
                href="/#contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/14 px-4 py-2 text-[0.75rem] font-medium text-white transition-colors hover:bg-white/[0.06]"
              >
                Connect
                <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </Reveal>

          {/* Prev / next */}
          <nav className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Article navigation">
            {older ? (
              <Link
                href={`/blog/${older.slug}`}
                className="group rounded-xl border border-white/[0.07] bg-white/[0.015] p-4 transition-colors hover:border-white/14 hover:bg-white/[0.035]"
              >
                <span className="flex items-center gap-1.5 font-mono text-[0.5rem] tracking-[0.14em] text-mist-600 uppercase">
                  <ArrowLeft className="size-2.5" aria-hidden />
                  Previous
                </span>
                <p className="mt-2 text-[0.875rem] leading-snug font-medium text-mist-200 group-hover:text-white">
                  {older.title}
                </p>
              </Link>
            ) : <span className="hidden sm:block" />}

            {newer ? (
              <Link
                href={`/blog/${newer.slug}`}
                className="group rounded-xl border border-white/[0.07] bg-white/[0.015] p-4 text-right transition-colors hover:border-white/14 hover:bg-white/[0.035]"
              >
                <span className="flex items-center justify-end gap-1.5 font-mono text-[0.5rem] tracking-[0.14em] text-mist-600 uppercase">
                  Next
                  <ArrowRight className="size-2.5" aria-hidden />
                </span>
                <p className="mt-2 text-[0.875rem] leading-snug font-medium text-mist-200 group-hover:text-white">
                  {newer.title}
                </p>
              </Link>
            ) : null}
          </nav>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </article>
  );
}
