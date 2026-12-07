import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function PostMeta({
  date,
  readingTime,
  className,
}: {
  date: string;
  readingTime: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-2 font-mono text-[0.5625rem] tracking-[0.1em] uppercase",
        className,
      )}
    >
      <time>{date}</time>
      <span className="text-mist-700">·</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="size-2.5" aria-hidden />
        {readingTime}
      </span>
    </p>
  );
}
