"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * SkillSparkline
 * A compact, deterministic visual for a skill level. Generated from the level
 * number (not random), so it is stable between server and client renders.
 */
export function SkillSparkline({
  level,
  bars = 14,
  className = "",
}: {
  level: number;
  bars?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  // Deterministic pseudo-random heights seeded by level + index.
  const heights = Array.from({ length: bars }, (_, i) => {
    const seed = Math.sin((i + 1) * (level + 2) * 12.9898) * 43758.5453;
    const frac = seed - Math.floor(seed);
    const base = 0.22 + (level / 5) * 0.6;
    return Math.min(1, Math.max(0.14, base * (0.55 + frac * 0.85)));
  });

  return (
    <div
      className={`flex h-6 items-end gap-[2px] ${className}`}
      aria-hidden="true"
    >
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-electric-500/40 to-electric-300"
          initial={reduce ? false : { height: 0, opacity: 0 }}
          whileInView={{ height: `${h * 100}%`, opacity: 0.35 + h * 0.6 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            duration: 0.5,
            delay: 0.02 * i,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ height: `${h * 100}%` }}
        />
      ))}
    </div>
  );
}
