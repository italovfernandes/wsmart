import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./primitives";

type Variant = "primary" | "ghost" | "outline" | "dark";
type Size = "sm" | "md";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]/50 disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-brand)] text-[var(--color-ink-700)] hover:brightness-110 hover:shadow-[0_0_36px_-6px_rgba(141,255,238,0.6)]",
  outline:
    "border border-white/15 bg-white/[0.03] text-[var(--color-fg)] hover:border-[var(--color-brand)]/50 hover:bg-white/[0.06]",
  ghost:
    "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] hover:bg-white/[0.05]",
  dark: "bg-[var(--ink-700)] text-white hover:brightness-125",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-10 px-6 text-sm", // 40px tall, 14px label per tokens
};

type ButtonLinkProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
} & ComponentProps<typeof Link>;

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </Link>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={cn("h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5", className)}
      aria-hidden
    >
      <path d="M4 10h11M10 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
