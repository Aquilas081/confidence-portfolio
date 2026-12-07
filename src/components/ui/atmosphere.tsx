/**
 * Atmosphere
 * ---------------------------------------------------------------------------
 * The only "3D" surface on the site: a slow, low-contrast aurora behind the
 * hero made from layered radial gradients. Pure CSS — no canvas, no JS, no
 * layout thrash. Intentionally subtle: it should read as depth, not decoration.
 * ---------------------------------------------------------------------------
 */
export function Atmosphere({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,#0b1530_0%,#060a14_46%,#04060d_100%)]" />

      {/* Blue aurora */}
      <div
        className="absolute -top-[24rem] left-1/2 h-[46rem] w-[68rem] -translate-x-1/2 rounded-full opacity-[0.42] blur-[110px] animate-float-slow"
        style={{
          background:
            "radial-gradient(closest-side, rgba(76,125,255,0.55), rgba(76,125,255,0.10) 62%, transparent 78%)",
        }}
      />

      {/* Violet counter-light */}
      <div
        className="absolute -right-40 top-[6rem] h-[34rem] w-[34rem] rounded-full opacity-[0.30] blur-[130px] animate-pulse-soft"
        style={{
          background:
            "radial-gradient(closest-side, rgba(139,92,246,0.55), transparent 72%)",
        }}
      />

      {/* Teal whisper, bottom-left, adds warmth to the palette */}
      <div
        className="absolute -left-32 bottom-[-10rem] h-[30rem] w-[30rem] rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(88,224,195,0.5), transparent 70%)",
        }}
      />

      {/* Grid veil */}
      <div className="grid-veil absolute inset-0 opacity-70" />

      {/* Fade to page background at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-ink-950" />
    </div>
  );
}

/** A restrained hairline grid used behind interior sections. */
export function SurfaceGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 opacity-[0.5] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "96px 96px",
        maskImage:
          "radial-gradient(ellipse 60% 50% at 50% 40%, #000 0%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 60% 50% at 50% 40%, #000 0%, transparent 75%)",
      }}
    />
  );
}
