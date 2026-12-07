import { siteConfig } from "@/content/site";
import { Scale, Database, Brain } from "lucide-react";

/**
 * Portrait
 * ---------------------------------------------------------------------------
 * A deliberate, non-photographic portrait plate: an editorial monogram built
 * from the three disciplines. Honest by design — it never pretends to be a
 * photo — and instantly replaced by setting `siteConfig.portrait` to a real
 * image in /public/profile/.
 * ---------------------------------------------------------------------------
 */

const disciplines = [
  { icon: Scale, label: "Law", note: "LL.B · BL" },
  { icon: Database, label: "Data", note: "Analysis · Engineering" },
  { icon: Brain, label: "AI", note: "ML · Automation" },
];

export function Portrait() {
  return (
    <figure className="group relative">
      {/* Ambient halo */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[3rem] opacity-70 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(60% 60% at 60% 30%, rgba(76,125,255,0.28), transparent 70%), radial-gradient(50% 50% at 20% 80%, rgba(139,92,246,0.22), transparent 70%)",
        }}
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900/60 p-px shadow-[0_50px_140px_-60px_rgba(0,0,0,1)]">
        <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-[radial-gradient(120%_110%_at_20%_0%,#0d1730_0%,#080d1a_52%,#050810_100%)]">
          {/* Corner ticks */}
          <Corner className="top-4 left-4" />
          <Corner className="top-4 right-4 rotate-90" />
          <Corner className="bottom-4 right-4 rotate-180" />
          <Corner className="bottom-4 left-4 -rotate-90" />

          <div className="relative flex aspect-[4/4.5] flex-col items-center justify-center px-6 py-10 sm:aspect-[4/5] sm:py-12">
            {/* Concentric rings */}
            <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
              {[80, 62, 44].map((size, index) => (
                <div
                  key={size}
                  className="absolute rounded-full border border-white/[0.055]"
                  style={{
                    width: `${size}%`,
                    aspectRatio: "1",
                    transform: `scale(${1 + index * 0.02})`,
                  }}
                />
              ))}
              <div className="absolute h-[44%] w-[44%] rounded-full bg-electric-500/10 blur-2xl" />
            </div>

            {siteConfig.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element -- user-supplied asset, unknown dimensions
              <img
                src={siteConfig.portrait}
                alt="Portrait of Confidence Okwelle"
                className="absolute inset-0 size-full object-cover"
                loading="eager"
              />
            ) : (
              <>
                {/* Monogram */}
                <div className="relative z-10 flex flex-col items-center">
                  <span className="font-serif text-[5.5rem] leading-[0.85] tracking-[-0.04em] text-white/95 sm:text-[6.5rem]">
                    CO
                  </span>
                  <span className="mt-3 h-px w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  <span className="mt-3 font-mono text-[0.5625rem] tracking-[0.28em] text-mist-400 uppercase">
                    Est. 2018 · Nigeria
                  </span>
                </div>

                {/* Signature line */}
                <div className="absolute inset-x-6 bottom-6 z-10">
                  <p className="text-center font-serif text-[0.95rem] leading-tight text-mist-300 italic">
                    “Engineering intelligent solutions
                    <br />
                    through AI, data and legal innovation.”
                  </p>
                </div>

                {/* Scan line */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-400/50 to-transparent animate-[floatSlow_9s_ease-in-out_infinite]"
                />
              </>
            )}
          </div>

          {/* Discipline footer — real information, not decoration */}
          <div className="relative grid grid-cols-3 gap-px border-t border-white/[0.07] bg-white/[0.04]">
            {disciplines.map(({ icon: Icon, label, note }) => (
              <div
                key={label}
                className="group/cell flex flex-col items-center gap-1.5 bg-ink-900/90 px-2 py-4 text-center transition-colors duration-500 hover:bg-ink-800/90"
              >
                <Icon
                  className="size-3.5 text-mist-400 transition-colors duration-500 group-hover/cell:text-electric-300"
                  aria-hidden
                />
                <span className="text-[0.75rem] font-medium tracking-[-0.01em] text-mist-100">
                  {label}
                </span>
                <span className="font-mono text-[0.5rem] leading-tight tracking-[0.08em] text-mist-500 uppercase">
                  {note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="sr-only">
        Editorial portrait plate for {siteConfig.name} representing the three
        disciplines: law, data and artificial intelligence.
      </figcaption>
    </figure>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute size-3 border-t border-l border-white/20 ${className}`}
    />
  );
}
