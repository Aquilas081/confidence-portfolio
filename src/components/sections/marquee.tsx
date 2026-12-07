/**
 * Marquee
 * A slow, readable band of disciplines.
 *
 * Two identical tracks sit side by side inside a flex row; each is `min-w-full`
 * and the animation translates the row by exactly -50%, so the second track
 * lands precisely where the first began — a seamless, gap-free loop at any
 * viewport width. The duplicate track is aria-hidden so screen readers hear
 * each term exactly once.
 */
export function Marquee({ items }: { items: readonly string[] }) {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-ink-950/40 py-4">
      <div className="mask-fade-x flex w-full overflow-hidden">
        {[0, 1].map((track) => (
          <div
            key={track}
            aria-hidden={track === 1 ? true : undefined}
            className="flex min-w-full shrink-0 animate-marquee items-center gap-10 pr-10 motion-reduce:animate-none"
          >
            {items.map((item) => (
              <span
                key={`${track}-${item}`}
                className="flex shrink-0 items-center gap-10 font-mono text-[0.625rem] tracking-[0.22em] whitespace-nowrap text-mist-500 uppercase"
              >
                {item}
                <span className="size-[3px] rounded-full bg-white/20" aria-hidden />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
