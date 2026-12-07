"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in ms — use to stagger siblings. */
  delay?: number;
  as?: ElementType;
  /** Distance travelled, in px. */
  y?: number;
  once?: boolean;
};

/**
 * Scroll reveal built on IntersectionObserver + CSS transitions.
 * Deliberately not a JS animation library: it costs ~0 bytes of runtime
 * per instance, respects prefers-reduced-motion via CSS, and cannot jank
 * the main thread while scrolling.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  y = 18,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", visible && "is-visible", className)}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          "--reveal-y": `${y}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
  );
}

/** Staggers children of a reveal group without extra wrappers. */
export function RevealGroup({
  children,
  className,
  stagger = 70,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <Reveal key={index} delay={index * stagger}>
              {child}
            </Reveal>
          ))
        : children}
    </div>
  );
}
