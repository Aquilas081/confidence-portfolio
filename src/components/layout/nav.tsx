"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/content/site";
import { GithubMark, LinkedinMark } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const reduce = useReducedMotion();
  const scrimRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const progress = useScrollProgress();

  /* Condense the bar once the hero starts leaving. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy for the desktop rail. */
  useEffect(() => {
    if (pathname !== "/") {
      setActive("");
      return;
    }
    const ids = navItems.map((item) => item.href.split("#")[1]);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  /* Lock scroll while the mobile sheet is open, and manage focus. */
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = original;
      window.clearTimeout(focusTimer);
      openerRef.current?.focus();
    };
  }, [open]);

  /* ⌘K / Ctrl+K opens the quick-jump palette. */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = useCallback((href: string) => {
    setOpen(false);
    setPaletteOpen(false);
    const [path, hash] = href.split("#");
    if (hash && (path === "/" || path === "" || path === pathname)) {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${hash}`);
      }
    }
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-white/[0.07] bg-ink-950/72 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page">
          <div
            className={cn(
              "flex items-center justify-between transition-[height] duration-500",
              scrolled ? "h-16" : "h-20",
            )}
          >
            {/* Mark */}
            <Link
              href="/"
              className="group flex items-center gap-3"
              aria-label={`${siteConfig.name} — home`}
            >
              <span className="relative grid size-9 place-items-center overflow-hidden rounded-[0.7rem] border border-white/12 bg-gradient-to-br from-white/12 to-white/[0.02]">
                <span className="absolute inset-0 bg-gradient-to-br from-electric-500/25 to-violet-500/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="relative font-mono text-[0.7rem] font-semibold tracking-[0.02em] text-white">
                  CO
                </span>
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="text-[0.8125rem] font-medium tracking-[-0.01em] text-white">
                  Confidence Okwelle
                </span>
                <span className="mt-1 font-mono text-[0.5625rem] tracking-[0.16em] text-mist-500 uppercase">
                  Law · Data · AI
                </span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 lg:flex"
            >
              {navItems.map((item) => {
                const hash = item.href.split("#")[1];
                const isActive = isHome && active === `#${hash}`;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => go(item.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-full px-3 py-2 text-[0.8125rem] font-medium tracking-[-0.005em] transition-colors duration-300",
                      isActive
                        ? "text-white"
                        : "text-mist-400 hover:text-mist-100",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-2 pl-3 text-[0.75rem] text-mist-400 transition-colors duration-300 hover:border-white/20 hover:text-mist-100 md:flex"
                aria-label="Open quick navigation"
              >
                <Command className="size-3.5" aria-hidden />
                <span className="font-mono text-[0.6875rem] tracking-wide">K</span>
              </button>

              <ButtonLink
                href="/#contact"
                size="sm"
                variant="secondary"
                className="hidden sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
              </ButtonLink>

              <button
                ref={openerRef}
                type="button"
                onClick={() => setOpen(true)}
                className="grid size-9 place-items-center rounded-full border border-white/10 text-mist-200 transition-colors hover:border-white/25 hover:text-white lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-nav"
              >
                <Menu className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>

        {/* Reading progress */}
        <div
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-electric-400 via-violet-400 to-transparent"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden
        />
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              ref={scrimRef}
              className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              className="absolute inset-x-3 top-3 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 pb-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
              initial={reduce ? false : { y: -20, opacity: 0, scale: 0.985 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { y: -12, opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
                <span className="font-mono text-[0.625rem] tracking-[0.18em] text-mist-500 uppercase">
                  Navigate
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-8 place-items-center rounded-full border border-white/10 text-mist-300"
                  aria-label="Close menu"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
              <ul className="px-2 pt-2">
                {navItems.map((item, i) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => go(item.href)}
                      className="flex items-center justify-between rounded-xl px-3 py-3.5 text-lg tracking-[-0.02em] text-mist-100 transition-colors hover:bg-white/[0.05]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.625rem] text-mist-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="size-4 text-mist-500" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2 px-5">
                <ButtonLink href="/#contact" size="md" className="flex-1">
                  Start a conversation
                </ButtonLink>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-mist-300 hover:text-white"
                >
                  <LinkedinMark className="size-4" />
                </a>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-mist-300 hover:text-white"
                >
                  <GithubMark className="size-4" />
                </a>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <QuickJump
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={go}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Command palette                                                     */
/* ------------------------------------------------------------------ */

function QuickJump({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const items = [
    ...navItems.map((item) => ({ ...item, kind: "Section" as const })),
    { label: "All projects", href: "/projects", index: "P", kind: "Page" as const },
    { label: "Writing", href: "/blog", index: "B", kind: "Page" as const },
    {
      label: "Download CV",
      href: "/api/cv",
      index: "↓",
      kind: "File" as const,
    },
    {
      label: "Email me",
      href: `mailto:${siteConfig.email}`,
      index: "@",
      kind: "Contact" as const,
    },
  ];

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/12 bg-ink-900/95 shadow-[0_50px_140px_-40px_rgba(0,0,0,0.95)]"
            initial={{ y: -8, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -6, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
              <Command className="size-4 text-mist-500" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && filtered[0]) {
                    const target = filtered[0];
                    if (target.href.startsWith("mailto:")) {
                      window.location.href = target.href;
                    } else if (target.href.startsWith("/api/")) {
                      window.location.href = target.href;
                    } else {
                      onNavigate(target.href);
                    }
                  }
                }}
                placeholder="Jump to a section…"
                className="h-12 w-full bg-transparent text-[0.9375rem] text-white placeholder:text-mist-500 focus:outline-none"
                aria-label="Search sections"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.625rem] text-mist-500">
                esc
              </kbd>
            </div>
            <ul className="max-h-[46vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-mist-500">
                  Nothing matches “{query}”.
                </li>
              ) : (
                filtered.map((item) => (
                  <li key={`${item.kind}-${item.href}`}>
                    <a
                      href={item.href}
                      onClick={(event) => {
                        if (item.href.startsWith("mailto:") || item.href.startsWith("/api/")) {
                          onClose();
                          return;
                        }
                        event.preventDefault();
                        onNavigate(item.href);
                      }}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-mist-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-4 font-mono text-[0.625rem] text-mist-500">
                          {item.index}
                        </span>
                        {item.label}
                      </span>
                      <span className="font-mono text-[0.5625rem] tracking-[0.14em] text-mist-500 uppercase">
                        {item.kind}
                      </span>
                    </a>
                  </li>
                ))
              )}
            </ul>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
