import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "quiet";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-[var(--ease-silk)] disabled:pointer-events-none disabled:opacity-50 will-change-transform";

const variants: Record<Variant, string> = {
  primary:
    "bg-white text-ink-950 shadow-[0_1px_0_0_rgba(255,255,255,0.6)_inset,0_14px_34px_-16px_rgba(160,190,255,0.7)] hover:-translate-y-0.5 hover:bg-mist-50 active:translate-y-0",
  secondary:
    "border border-white/14 bg-white/[0.03] text-mist-100 backdrop-blur-md hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] active:translate-y-0",
  ghost:
    "text-mist-200 hover:bg-white/[0.06] hover:text-white",
  quiet:
    "border border-transparent text-mist-300 hover:border-white/10 hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-[3.25rem] px-6 text-[0.9375rem]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  ...rest
}: ButtonLinkProps) {
  const isExternal =
    external ?? (/^(https?:|mailto:|tel:)/.test(href) || href.startsWith("/api/"));

  if (isExternal) {
    const isHttp = href.startsWith("http");
    return (
      <a
        href={href}
        className={buttonClasses({ variant, size, className })}
        {...(isHttp
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: {
  variant?: Variant;
  size?: Size;
} & ComponentProps<"button">) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
