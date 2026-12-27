import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-accent px-5 py-2.5 text-accent-foreground hover:bg-foreground hover:text-background",
  secondary:
    "border border-line bg-transparent px-5 py-2.5 text-foreground hover:border-foreground",
  text: "px-0 py-0 text-foreground underline decoration-line underline-offset-4 hover:decoration-foreground",
} as const;

export type CtaVariant = keyof typeof variants;

export function ctaClassName(variant: CtaVariant = "primary", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 text-sm font-medium transition-colors duration-200",
    variants[variant],
    className,
  );
}

type CTAProps = {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  external?: boolean;
  /** Keeps the new-tab behavior without the arrow, for inline text links. */
  showExternalIcon?: boolean;
  download?: string;
  className?: string;
  onClick?: () => void;
};

export function CTA({
  href,
  children,
  variant = "primary",
  external = false,
  showExternalIcon = true,
  download,
  className,
  onClick,
}: CTAProps) {
  const classes = ctaClassName(variant, className);
  const content = (
    <>
      {children}
      {external && showExternalIcon ? (
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      ) : null}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );

  if (!href.startsWith("/") || external || download) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...(download ? { download } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
