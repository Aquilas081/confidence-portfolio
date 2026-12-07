import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { navItems } from "@/content/site";
import { Atmosphere } from "@/components/ui/atmosphere";

export default function NotFound() {
  return (
    <div className="relative isolate flex min-h-dvh items-center">
      <Atmosphere />

      <div className="container-page py-32">
        <div className="max-w-2xl">
          <p className="font-mono text-[0.5625rem] tracking-[0.24em] text-electric-300/90 uppercase">
            Error 404
          </p>

          <h1 className="mt-5 font-serif text-[clamp(4rem,14vw,9rem)] leading-[0.82] tracking-[-0.04em] text-white">
            404
          </h1>

          <p className="mt-6 text-[1.25rem] leading-snug tracking-[-0.02em] text-mist-200">
            This page doesn&apos;t exist — which, unlike some claims on the
            internet, is verifiable.
          </p>

          <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-mist-500">
            The link may be outdated, or the page may have moved. Everything on
            the site is reachable from one of these sections.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            <Link
              href="/"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink-950 transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              Back home
            </Link>
            <Link
              href="/#contact"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/14 px-5 text-sm font-medium text-mist-100 transition-colors hover:bg-white/[0.06]"
            >
              Get in touch
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          <div className="mt-12 border-t border-white/[0.07] pt-6">
            <p className="font-mono text-[0.5rem] tracking-[0.18em] text-mist-600 uppercase">
              Sections
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[0.8125rem] text-mist-400 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
